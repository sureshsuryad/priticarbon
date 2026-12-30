import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { Database } from "../src/lib/db/client";
import { buyerRequirements, contacts, emailLogs, leads, organisations, projectDocuments, projects, settings, supplierSubmissions } from "../src/lib/db/schema";
import { confirmationEmail } from "../src/lib/email";
import { RATE_LIMIT, RateLimitedError, submitEnquiry } from "../src/lib/leads";
import { buyerEnquirySchema, projectEnquirySchema, supplierEnquirySchema } from "../src/lib/validation/enquiries";
import { contact, testDb } from "./helpers";

let db: Database;
let close: () => Promise<void>;
const send = vi.fn(async () => ({ status: "sent" as const, providerId: "msg_1" }));

beforeAll(async () => {
  ({ db, close } = await testDb());
  await db.insert(settings).values({ key: "notificationEmail", value: "team@example.com" });
});
afterAll(() => close());

describe("submitEnquiry", () => {
  it("stores a buyer requirement with contact, organisation and emails", async () => {
    const data = buyerEnquirySchema.parse({ ...contact, organisation: "Acme Steel", country: "India", intendedUse: "compliance", requiredVolume: "25000", projectCategories: ["forestry", "waste"] });
    const { id, reference } = await submitEnquiry(db, { type: "buyer", data }, { ipHash: "ip-a", send });
    expect(reference).toMatch(/^PC-\d{4}-[A-Z2-9]{6}$/);

    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    expect(lead!.status).toBe("new");
    expect(lead!.submittedData).not.toHaveProperty("consent");
    expect(lead!.submittedData).not.toHaveProperty("website");
    const [req] = await db.select().from(buyerRequirements).where(eq(buyerRequirements.leadId, id));
    expect(req!.requiredVolume).toBe(25000);
    expect(req!.projectCategories).toEqual(["forestry", "waste"]);

    const logs = await db.select().from(emailLogs).where(eq(emailLogs.leadId, id));
    expect(logs.map((l) => l.to).sort()).toEqual(["asha@example.com", "team@example.com"]);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("reuses the contact and organisation for repeat enquiries", async () => {
    const data = buyerEnquirySchema.parse({ ...contact, organisation: "ACME STEEL ", country: "India", intendedUse: "exploring", requiredVolume: 10 });
    await submitEnquiry(db, { type: "buyer", data }, { ipHash: "ip-b", send });
    expect(await db.select().from(contacts)).toHaveLength(1);
    expect(await db.select().from(organisations)).toHaveLength(1);
  });

  it("creates a potential project holding only the estimate, plus documents", async () => {
    const stored: string[] = [];
    const data = projectEnquirySchema.parse({ ...contact, email: "farm@example.com", organisation: "Green Farms", location: "Nashik, Maharashtra", country: "India", category: "agriculture", landOwnership: "owned", implementationStatus: "planning", estimatedAnnualReductions: "1200" });
    const { id } = await submitEnquiry(db, { type: "project", data }, {
      ipHash: "ip-c",
      send,
      files: [{ name: "map.pdf", contentType: "application/pdf", bytes: new Uint8Array([0x25, 0x50, 0x44, 0x46]) }],
      storeFile: async (key) => { stored.push(key); },
    });
    const [p] = await db.select().from(projects).where(eq(projects.leadId, id));
    expect(p!.status).toBe("potential");
    expect(p!.estimatedAnnualReductions).toBe(1200);
    expect([p!.verifiedReductions, p!.creditsIssued, p!.creditsRetired]).toEqual([null, null, null]);
    const docs = await db.select().from(projectDocuments).where(eq(projectDocuments.leadId, id));
    expect(docs).toHaveLength(1);
    expect(docs[0]!.projectId).toBe(p!.id);
    expect(stored).toEqual([docs[0]!.storageKey]);
    expect(docs[0]!.storageKey.startsWith(`leads/${id}/`)).toBe(true);
  });

  it("keeps supplier submissions private by default", async () => {
    const data = supplierEnquirySchema.parse({ ...contact, email: "s@example.com", organisation: "Supply Co", projectLocation: "Odisha", projectType: "blue_carbon", creditStatus: "issued_available", availableQuantity: "800", askingPrice: "12.5", askingPriceCurrency: "USD" });
    const { id } = await submitEnquiry(db, { type: "supplier", data }, { ipHash: "ip-d", send });
    const [s] = await db.select().from(supplierSubmissions).where(eq(supplierSubmissions.leadId, id));
    expect(s!.publicDisplayPermitted).toBe(false);
    expect(s!.reportedAvailableQuantity).toBe(800);
    expect(s!.askingPricePerTonne).toBe("12.50");
  });

  it("rate-limits repeated submissions from one IP", async () => {
    const data = buyerEnquirySchema.parse({ ...contact, email: "rl@example.com", organisation: "RL", country: "India", intendedUse: "exploring", requiredVolume: 1 });
    for (let i = 0; i < RATE_LIMIT.max; i++) await submitEnquiry(db, { type: "buyer", data }, { ipHash: "ip-spam", send });
    await expect(submitEnquiry(db, { type: "buyer", data }, { ipHash: "ip-spam", send })).rejects.toBeInstanceOf(RateLimitedError);
  });

  it("logs skipped emails when email is not configured", async () => {
    const data = buyerEnquirySchema.parse({ ...contact, email: "noemail@example.com", organisation: "NE", country: "India", intendedUse: "exploring", requiredVolume: 1 });
    const { id } = await submitEnquiry(db, { type: "buyer", data }, { ipHash: "ip-e" });
    const logs = await db.select().from(emailLogs).where(eq(emailLogs.leadId, id));
    expect(logs.every((l) => l.status === "skipped")).toBe(true);
  });
});

describe("submitEnquiry safeguards", () => {
  const data = (over: object = {}) => buyerEnquirySchema.parse({ ...contact, email: "safe@example.com", organisation: "Safe Co", country: "India", intendedUse: "exploring", requiredVolume: 1, ...over });

  it("returns the reference even when emails or their log fail after saving", async () => {
    const broken = vi.fn(async () => { throw new Error("mail service down"); });
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const { id, reference } = await submitEnquiry(db, { type: "buyer", data: data() }, { ipHash: "ip-f", send: broken });
    expect(reference).toMatch(/^PC-/);
    expect(await db.select().from(leads).where(eq(leads.id, id))).toHaveLength(1);
    expect(broken).toHaveBeenCalledTimes(2); // the team email is still tried after the first one fails
    expect(quiet).toHaveBeenCalled();
    quiet.mockRestore();
  });

  it("does not let a repeat enquiry change what is known about a contact or organisation", async () => {
    const { id } = await submitEnquiry(db, { type: "buyer", data: data({ name: "Someone Else", phone: "+91 11111 11111", country: "Elsewhere" }) }, { ipHash: "ip-g", send });
    const [c] = await db.select().from(contacts).where(eq(contacts.email, "safe@example.com"));
    expect([c!.name, c!.phone]).toEqual(["Asha Rao", null]);
    const [o] = await db.select().from(organisations).where(eq(organisations.nameKey, "safe co"));
    expect(o!.country).toBe("India");
    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    expect(lead!.submittedData).toMatchObject({ name: "Someone Else", phone: "+91 11111 11111", country: "Elsewhere" });
  });

  it("keeps the sender's own words out of the confirmation email", () => {
    const { subject, text } = confirmationEmail("PC-2612-ABCDEF", "Buyer enquiry");
    expect(subject + text).toContain("PC-2612-ABCDEF");
    expect(text).toMatch(/^Hello,\n/);
  });
});
