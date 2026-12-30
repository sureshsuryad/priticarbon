import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, ExternalLink } from "lucide-react";
import { z } from "zod";
import { DocumentReview, LeadControls, NoteForm } from "@/components/admin/lead-controls";
import { DefinitionList, Panel } from "@/components/admin/ui";
import { LeadStatusBadge, LeadTypeBadge, ProjectStatusBadge } from "@/components/ui/status-badge";
import { getLead, listTeam } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth";
import {
  BUYER_INTENDED_USE_LABELS,
  IMPLEMENTATION_STATUS_LABELS,
  LAND_OWNERSHIP_LABELS,
  PROJECT_CATEGORY_LABELS,
  SUPPLIER_CREDIT_STATUS_LABELS,
} from "@/lib/constants";
import { formatDateTime, formatNumber, humanize } from "@/lib/utils";

export const metadata: Metadata = { title: "Enquiry" };

const label = (map: Record<string, string>, v: string | null | undefined) => (v ? (map[v] ?? humanize(v)) : null);

export default async function LeadPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireUser();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const [lead, team] = await Promise.all([getLead(id), listTeam()]);
  if (!lead) notFound();
  const data = lead.submittedData as Record<string, unknown>;
  // A repeat enquiry never changes the saved contact, so show what this person typed when it differs.
  const typed = (field: "name" | "phone", saved: string | null) =>
    data[field] && data[field] !== saved ? `${data[field]} (saved contact: ${saved ?? "none"})` : saved;

  let details: { label: string; value: React.ReactNode }[] = [];
  if (lead.type === "buyer" && lead.buyerRequirement) {
    const b = lead.buyerRequirement;
    details = [
      { label: "Intended use", value: label(BUYER_INTENDED_USE_LABELS, b.intendedUse) },
      { label: "Required volume", value: `${formatNumber(b.requiredVolume)} tCO₂e` },
      { label: "Preferred programme / standard", value: b.preferredStandard },
      { label: "Project categories", value: b.projectCategories.map((c) => label(PROJECT_CATEGORY_LABELS, c)).join(", ") },
      { label: "Vintage preference", value: b.vintagePreference },
      { label: "Delivery preference", value: b.deliveryPreference },
      { label: "Budget range", value: b.budgetRange },
    ];
  } else if (lead.type === "supplier" && lead.supplierSubmission) {
    const s = lead.supplierSubmission;
    details = [
      { label: "Project type", value: label(PROJECT_CATEGORY_LABELS, s.projectType) },
      { label: "Project location", value: s.projectLocation },
      { label: "Registry / programme", value: s.registry },
      { label: "Project ID", value: s.registryProjectId },
      { label: "Credit status (as reported, unverified)", value: label(SUPPLIER_CREDIT_STATUS_LABELS, s.creditStatus) },
      { label: "Vintage", value: s.vintage },
      { label: "Reported available issued quantity", value: s.reportedAvailableQuantity ? `${formatNumber(s.reportedAvailableQuantity)} tCO₂e` : null },
      { label: "Asking price", value: s.askingPricePerTonne ? `${s.askingPricePerTonne} ${s.askingPriceCurrency} / t` : null },
      { label: "Public display permitted", value: s.publicDisplayPermitted ? "Yes" : "No — keep private" },
    ];
  } else if (lead.type === "project" && lead.project) {
    const p = lead.project;
    details = [
      { label: "Project", value: <Link href={`/admin/projects/${p.id}`} className="font-semibold text-secondary hover:underline">{p.name}</Link> },
      { label: "Project status", value: <ProjectStatusBadge status={p.status} /> },
      { label: "Category", value: label(PROJECT_CATEGORY_LABELS, p.category) },
      { label: "Location", value: `${p.location}${p.country ? `, ${p.country}` : ""}` },
      { label: "Land / facility ownership", value: label(LAND_OWNERSHIP_LABELS, p.landOwnership) },
      { label: "Implementation status", value: label(IMPLEMENTATION_STATUS_LABELS, p.implementationStatus) },
      { label: "Existing programme / registry", value: p.existingProgramme },
      { label: "Submitter's estimate (unverified)", value: p.estimatedAnnualReductions ? `${formatNumber(p.estimatedAnnualReductions)} tCO₂e / year` : null },
      { label: "Existing monitoring data", value: p.monitoringData },
    ];
  } else if (lead.type === "corporate") {
    details = [
      { label: "Industry", value: data.industry as string },
      { label: "Country", value: data.country as string },
      { label: "Company size", value: data.companySize ? `${data.companySize} employees` : null },
      { label: "Main requirement", value: humanize(data.requirement as string) },
    ];
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/enquiries" className="text-sm text-muted hover:text-primary">← All enquiries</Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-mono text-2xl font-bold">{lead.reference}</h1>
          <LeadTypeBadge type={lead.type} />
          <LeadStatusBadge status={lead.status} />
        </div>
        <p className="mt-1 text-sm text-muted">{lead.subject}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <Panel title="Contact and organisation">
            <DefinitionList
              items={[
                { label: "Name", value: typed("name", lead.contact.name) },
                { label: "Email", value: <a href={`mailto:${lead.contact.email}?subject=${encodeURIComponent(`Your enquiry ${lead.reference}`)}`} className="text-secondary hover:underline">{lead.contact.email}</a> },
                { label: "Phone", value: typed("phone", lead.contact.phone) },
                { label: "Organisation", value: lead.organisation?.name },
                { label: "Country", value: lead.organisation?.country },
                { label: "Industry", value: lead.organisation?.industry },
              ]}
            />
          </Panel>

          {details.length > 0 && (
            <Panel title="Submitted information">
              <DefinitionList items={details} />
            </Panel>
          )}

          {lead.message && (
            <Panel title="Message">
              <p className="whitespace-pre-wrap text-sm leading-6">{lead.message}</p>
            </Panel>
          )}

          <Panel title={`Documents (${lead.documents.length})`}>
            {lead.documents.length === 0 ? (
              <p className="text-sm text-muted">No documents attached.</p>
            ) : (
              <ul className="divide-y divide-line">
                {lead.documents.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                    <span className="min-w-0 flex-1 truncate font-medium">{d.originalName}</span>
                    <span className="text-xs text-muted">{Math.ceil(d.sizeBytes / 1024)} KB</span>
                    <DocumentReview id={d.id} value={d.reviewStatus} />
                    <a href={`/api/admin/documents/${d.id}`} className="inline-flex items-center gap-1 font-semibold text-secondary hover:underline">
                      <Download aria-hidden className="size-4" /> Download
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-muted">Files are not virus-scanned. Open them on an up-to-date device and treat them as untrusted.</p>
          </Panel>

          <Panel title="Internal notes and follow-up history">
            <NoteForm leadId={lead.id} />
            <ol className="mt-6 space-y-4 border-l border-line pl-5">
              {lead.notes.map((n) => (
                <li key={n.id} className="relative">
                  <span className={`absolute -left-[1.6rem] top-1.5 size-2.5 rounded-full ${n.kind === "note" ? "bg-secondary" : "bg-line"}`} />
                  <p className={`whitespace-pre-wrap text-sm ${n.kind === "note" ? "" : "text-muted"}`}>{n.body}</p>
                  <p className="mt-0.5 text-xs text-muted">{n.author?.name ?? "Unknown"} · {formatDateTime(n.createdAt)}</p>
                </li>
              ))}
              <li className="relative">
                <span className="absolute -left-[1.6rem] top-1.5 size-2.5 rounded-full bg-line" />
                <p className="text-sm text-muted">Enquiry submitted through the website</p>
                <p className="mt-0.5 text-xs text-muted">{formatDateTime(lead.createdAt)}</p>
              </li>
            </ol>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Manage">
            <LeadControls
              leadId={lead.id}
              status={lead.status}
              assignedToId={lead.assignedToId}
              team={team.filter((u) => u.active).map((u) => ({ id: u.id, name: u.name }))}
            />
          </Panel>
          <Panel title="Record">
            <DefinitionList
              items={[
                { label: "Created", value: formatDateTime(lead.createdAt) },
                { label: "Last updated", value: formatDateTime(lead.updatedAt) },
                { label: "Consent given", value: formatDateTime(lead.consentAt) },
                {
                  label: "Referring page",
                  value: lead.source ? (
                    <span className="inline-flex items-center gap-1 break-all text-xs">{lead.source}<ExternalLink aria-hidden className="size-3" /></span>
                  ) : null,
                },
              ]}
            />
          </Panel>
        </div>
      </div>
    </div>
  );
}
