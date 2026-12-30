// Enquiry intake: one service used by every public form endpoint.
import { randomBytes, randomUUID } from "node:crypto";
import { and, count, eq, gt, sql } from "drizzle-orm";
import { LEAD_TYPE_LABELS, type LeadType } from "./constants";
import type { Database } from "./db/client";
import {
  buyerRequirements,
  contacts,
  emailLogs,
  leads,
  organisations,
  projectDocuments,
  projects,
  settings,
  supplierSubmissions,
} from "./db/schema";
import { confirmationEmail, sendEmail, teamNotificationEmail, type EmailResult } from "./email";
import { site } from "./site";
import type { CheckedFile } from "./storage/files";
import { sha256Hex } from "./security";
import type {
  BuyerEnquiry,
  CorporateEnquiry,
  GeneralEnquiry,
  ProjectEnquiry,
  SupplierEnquiry,
} from "./validation/enquiries";

export const RATE_LIMIT = { max: 5, windowMinutes: 15 };

export type EnquiryInput =
  | { type: "general"; data: GeneralEnquiry }
  | { type: "corporate"; data: CorporateEnquiry }
  | { type: "project"; data: ProjectEnquiry }
  | { type: "buyer"; data: BuyerEnquiry }
  | { type: "supplier"; data: SupplierEnquiry };

export type StoreFile = (key: string, bytes: Uint8Array, contentType: string) => Promise<void>;
export type SendEmail = (msg: { to: string; subject: string; text: string; replyTo?: string }) => Promise<EmailResult>;

export class RateLimitedError extends Error {}

export function newReference(now = new Date()) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand = Array.from(randomBytes(6), (b) => alphabet[b % alphabet.length]).join("");
  const yymm = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  return `PC-${yymm}-${rand}`;
}

export async function isRateLimited(db: Database, ipHash: string | null) {
  if (!ipHash) return false;
  const since = new Date(Date.now() - RATE_LIMIT.windowMinutes * 60_000);
  const [row] = await db
    .select({ n: count() })
    .from(leads)
    .where(and(eq(leads.ipHash, ipHash), gt(leads.createdAt, since)));
  return (row?.n ?? 0) >= RATE_LIMIT.max;
}

/** Strip anti-spam and consent fields; keep everything else as submitted. */
function submittedData(data: Record<string, unknown>) {
  const rest = { ...data };
  for (const key of ["website", "consent"]) delete rest[key];
  return rest;
}

export async function submitEnquiry(
  db: Database,
  input: EnquiryInput,
  opts: {
    ipHash: string | null;
    userAgent?: string | null;
    source?: string | null;
    files?: CheckedFile[];
    storeFile?: StoreFile;
    send?: SendEmail;
  },
) {
  if (await isRateLimited(db, opts.ipHash)) throw new RateLimitedError();

  const { type, data } = input;
  const leadId = randomUUID();
  const reference = newReference();
  const orgName = "organisation" in data ? data.organisation : undefined;

  // Upload documents first, so the database only references stored files.
  const stored: { file: CheckedFile; key: string }[] = [];
  if (opts.files?.length) {
    if (!opts.storeFile) throw new Error("File storage unavailable");
    for (const file of opts.files) {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
      const key = `leads/${leadId}/${randomUUID()}.${ext}`;
      await opts.storeFile(key, file.bytes, file.contentType);
      stored.push({ file, key });
    }
  }

  await db.transaction(async (tx) => {
    let organisationId: string | null = null;
    if (orgName) {
      const country = "country" in data ? data.country : undefined;
      const industry = "industry" in data ? data.industry : undefined;
      const size = "companySize" in data ? data.companySize : undefined;
      const [org] = await tx
        .insert(organisations)
        .values({ name: orgName, nameKey: orgName.trim().toLowerCase(), country, industry, size })
        .onConflictDoUpdate({
          target: organisations.nameKey,
          // Anyone can type a company's name, so a new enquiry fills blanks but never replaces what is known.
          set: {
            country: sql`coalesce(${organisations.country}, excluded.country)`,
            industry: sql`coalesce(${organisations.industry}, excluded.industry)`,
            size: sql`coalesce(${organisations.size}, excluded.size)`,
            updatedAt: new Date(),
          },
        })
        .returning({ id: organisations.id });
      organisationId = org!.id;
    }

    const [contact] = await tx
      .insert(contacts)
      .values({ name: data.name, email: data.email, phone: data.phone, organisationId })
      .onConflictDoUpdate({
        target: contacts.email,
        // Nobody has proved this address is theirs, so the contact stays as it is. The lead keeps what was typed.
        set: { updatedAt: new Date() },
      })
      .returning({ id: contacts.id });

    await tx.insert(leads).values({
      id: leadId,
      reference,
      type,
      contactId: contact!.id,
      organisationId,
      subject: subjectFor(input),
      message: "message" in data ? (data.message ?? null) : null,
      submittedData: submittedData(data as Record<string, unknown>),
      source: opts.source ?? null,
      consentAt: new Date(),
      ipHash: opts.ipHash,
      userAgent: opts.userAgent?.slice(0, 300) ?? null,
    });

    let projectId: string | null = null;
    if (input.type === "project") {
      const d = input.data;
      const [p] = await tx
        .insert(projects)
        .values({
          leadId,
          organisationId,
          name: d.projectName || `${PROJECT_NAME_PREFIX[d.category] ?? "Project"} — ${d.location}`,
          location: d.location,
          country: d.country,
          category: d.category,
          status: "potential",
          landOwnership: d.landOwnership,
          implementationStatus: d.implementationStatus,
          monitoringData: d.monitoringData,
          existingProgramme: d.existingProgramme,
          // Estimates only. Verified/issued quantities stay empty until evidenced.
          estimatedAnnualReductions: d.estimatedAnnualReductions ?? null,
        })
        .returning({ id: projects.id });
      projectId = p!.id;
    } else if (input.type === "buyer") {
      const d = input.data;
      await tx.insert(buyerRequirements).values({
        leadId,
        intendedUse: d.intendedUse,
        preferredStandard: d.preferredStandard,
        projectCategories: d.projectCategories,
        vintagePreference: d.vintagePreference,
        requiredVolume: d.requiredVolume,
        deliveryPreference: d.deliveryPreference,
        budgetRange: d.budgetRange,
      });
    } else if (input.type === "supplier") {
      const d = input.data;
      await tx.insert(supplierSubmissions).values({
        leadId,
        projectLocation: d.projectLocation,
        projectType: d.projectType,
        registry: d.registry,
        registryProjectId: d.registryProjectId,
        creditStatus: d.creditStatus,
        vintage: d.vintage,
        reportedAvailableQuantity: d.availableQuantity ?? null,
        askingPricePerTonne: d.askingPrice !== undefined ? String(d.askingPrice) : null,
        askingPriceCurrency: d.askingPrice !== undefined ? d.askingPriceCurrency : null,
        publicDisplayPermitted: false,
      });
    }

    if (stored.length) {
      await tx.insert(projectDocuments).values(
        stored.map(({ file, key }) => ({
          leadId,
          projectId,
          originalName: file.name,
          storageKey: key,
          contentType: file.contentType,
          sizeBytes: file.bytes.byteLength,
          sha256: sha256Hex(file.bytes),
        })),
      );
    }
  });

  await notify(db, { leadId, reference, type, name: data.name, email: data.email, organisation: orgName }, opts.send ?? sendEmail);

  return { id: leadId, reference };
}

const PROJECT_NAME_PREFIX: Record<string, string> = {
  agriculture: "Agriculture project",
  renewable_energy: "Renewable energy project",
  forestry: "Forestry project",
  waste: "Waste project",
  industry: "Industrial project",
  energy_efficiency: "Energy efficiency project",
  blue_carbon: "Blue carbon project",
};

function subjectFor(input: EnquiryInput): string {
  switch (input.type) {
    case "general":
      return input.data.subject;
    case "corporate":
      return `Corporate enquiry: ${input.data.requirement.replaceAll("_", " ")}`;
    case "project":
      return `Project enquiry: ${input.data.category.replaceAll("_", " ")} in ${input.data.location}`;
    case "buyer":
      return `Buyer requirement: ${input.data.requiredVolume.toLocaleString("en-IN")} tCO2e`;
    case "supplier":
      return `Supplier submission: ${input.data.projectType.replaceAll("_", " ")} in ${input.data.projectLocation}`;
  }
}

/** Emails the sender and the team. The enquiry is already saved, so a failure here is logged and never thrown. */
async function notify(
  db: Database,
  lead: { leadId: string; reference: string; type: LeadType; name: string; email: string; organisation?: string },
  send: SendEmail,
) {
  const typeLabel = LEAD_TYPE_LABELS[lead.type];
  const failed = (e: unknown) => console.error(`Enquiry ${lead.reference} was saved, but an email step failed`, e);
  const [setting] = await db
    .select({ value: settings.value })
    .from(settings)
    .where(eq(settings.key, "notificationEmail"))
    .catch((e) => {
      failed(e);
      return [];
    });
  const teamEmail = setting?.value || process.env.NOTIFICATION_EMAIL;

  const messages: { to: string; template: string; subject: string; text: string; replyTo?: string }[] = [
    { to: lead.email, template: "enquiry_confirmation", ...confirmationEmail(lead.reference, typeLabel) },
  ];
  if (teamEmail) {
    messages.push({
      to: teamEmail,
      template: "team_notification",
      replyTo: lead.email,
      ...teamNotificationEmail({
        reference: lead.reference,
        typeLabel,
        name: lead.name,
        email: lead.email,
        organisation: lead.organisation,
        adminUrl: `${site.url}/admin/enquiries/${lead.leadId}`,
      }),
    });
  }

  for (const m of messages) {
    try {
      const result = await send({ to: m.to, subject: m.subject, text: m.text, replyTo: m.replyTo });
      await db.insert(emailLogs).values({
        leadId: lead.leadId,
        to: m.to,
        subject: m.subject,
        template: m.template,
        status: result.status,
        providerId: result.providerId,
        error: result.error,
      });
    } catch (e) {
      failed(e);
    }
  }
}
