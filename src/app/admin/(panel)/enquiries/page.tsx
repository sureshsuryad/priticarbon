import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, DataTable } from "@/components/admin/ui";
import { buttonClasses } from "@/components/ui/button";
import { LeadStatusBadge, LeadTypeBadge } from "@/components/ui/status-badge";
import { listLeads } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth";
import { LEAD_STATUS_LABELS, LEAD_TYPE_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Enquiries" };

const selectCls = "rounded-lg border border-line bg-white px-3 py-2 text-sm";

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireUser();
  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  const filters = { type: str(sp.type), status: str(sp.status), q: str(sp.q)?.slice(0, 100), page: Number(str(sp.page) ?? 1) || 1 };
  const { rows, page, hasMore } = await listLeads(filters);
  const title = filters.type ? `${LEAD_TYPE_LABELS[filters.type as keyof typeof LEAD_TYPE_LABELS] ?? "All"} enquiries` : "All enquiries";

  const pageHref = (p: number) => {
    const q = new URLSearchParams(Object.entries({ ...filters, page: String(p) }).filter(([, v]) => v) as [string, string][]);
    return `/admin/enquiries?${q}`;
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader title={title} description="Every enquiry submitted through the website." />
      <form className="flex flex-wrap items-end gap-3" role="search">
        <label className="text-sm">
          <span className="mb-1 block text-xs font-semibold text-muted">Search</span>
          <input name="q" defaultValue={filters.q} placeholder="Reference, name, email, organisation" className={`${selectCls} w-72`} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-xs font-semibold text-muted">Type</span>
          <select name="type" defaultValue={filters.type ?? ""} className={selectCls}>
            <option value="">All types</option>
            {Object.entries(LEAD_TYPE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-xs font-semibold text-muted">Status</span>
          <select name="status" defaultValue={filters.status ?? ""} className={selectCls}>
            <option value="">All statuses</option>
            <option value="open">Open (needs action)</option>
            {Object.entries(LEAD_STATUS_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <button className={buttonClasses("primary", "sm")}>Apply</button>
        <Link href="/admin/enquiries" className={buttonClasses("ghost", "sm")}>Reset</Link>
      </form>
      <DataTable head={["Reference", "Type", "Contact", "Organisation", "Subject", "Assigned", "Received", "Status"]} empty={rows.length === 0}>
        {rows.map((l) => (
          <tr key={l.id}>
            <td><Link href={`/admin/enquiries/${l.id}`} className="whitespace-nowrap font-mono font-semibold text-secondary hover:underline">{l.reference}</Link></td>
            <td><LeadTypeBadge type={l.type} /></td>
            <td><span className="block">{l.contactName}</span><span className="block text-xs text-muted">{l.contactEmail}</span></td>
            <td>{l.organisation ?? "—"}</td>
            <td className="max-w-64 truncate" title={l.subject ?? ""}>{l.subject}</td>
            <td>{l.assignedTo ?? <span className="text-muted">Unassigned</span>}</td>
            <td className="whitespace-nowrap text-muted">{formatDateTime(l.createdAt)}</td>
            <td><LeadStatusBadge status={l.status} /></td>
          </tr>
        ))}
      </DataTable>
      <div className="flex justify-between text-sm">
        {page > 1 ? <Link href={pageHref(page - 1)} className="font-semibold text-secondary">← Previous</Link> : <span />}
        <span className="text-muted">Page {page}</span>
        {hasMore ? <Link href={pageHref(page + 1)} className="font-semibold text-secondary">Next →</Link> : <span />}
      </div>
    </div>
  );
}
