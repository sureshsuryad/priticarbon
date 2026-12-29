import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, DataTable, Panel, StatCard } from "@/components/admin/ui";
import { LeadStatusBadge, LeadTypeBadge } from "@/components/ui/status-badge";
import { dashboardStats, listLeads } from "@/lib/admin-queries";
import { describeAudit } from "@/lib/audit-labels";
import { requireUser } from "@/lib/auth";
import { LEAD_TYPE_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [stats, latest] = await Promise.all([dashboardStats(), listLeads({ status: "new" })]);

  return (
    <div className="space-y-8">
      <AdminPageHeader title={`Welcome, ${user.name.split(" ")[0]}`} description="Live figures from the enquiry database." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total enquiries" value={stats.total} href="/admin/enquiries" />
        <StatCard label="New enquiries" value={stats.newCount} href="/admin/enquiries?status=new" hint="Not yet reviewed" />
        <StatCard label="Awaiting follow-up" value={stats.awaitingFollowUp} href="/admin/enquiries?status=open" hint="Under review, contact requested or in discussion" />
        <StatCard label="Potential projects submitted" value={stats.projects} href="/admin/projects" />
        <StatCard label="Buyer requirements received" value={stats.buyers} href="/admin/enquiries?type=buyer" />
        <StatCard label="Supplier submissions received" value={stats.suppliers} href="/admin/enquiries?type=supplier" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="New enquiries" actions={<Link href="/admin/enquiries?status=new" className="text-sm font-semibold text-secondary">View all</Link>}>
          {latest.rows.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No new enquiries. You&apos;re up to date.</p>
          ) : (
            <div className="-m-5">
              <DataTable head={["Reference", "Type", "From", "Received", "Status"]}>
                {latest.rows.slice(0, 8).map((l) => (
                  <tr key={l.id}>
                    <td><Link href={`/admin/enquiries/${l.id}`} className="whitespace-nowrap font-mono font-semibold text-secondary hover:underline">{l.reference}</Link></td>
                    <td><LeadTypeBadge type={l.type} /></td>
                    <td>{l.organisation ?? l.contactName}</td>
                    <td className="whitespace-nowrap text-muted">{formatDateTime(l.createdAt)}</td>
                    <td><LeadStatusBadge status={l.status} /></td>
                  </tr>
                ))}
              </DataTable>
            </div>
          )}
        </Panel>
        <div className="space-y-6">
          <Panel title="Enquiries by journey">
            <ul className="space-y-3">
              {stats.byType.map((t) => {
                const pct = stats.total ? Math.round((t.n / stats.total) * 100) : 0;
                return (
                  <li key={t.type}>
                    <div className="flex justify-between text-sm">
                      <Link href={`/admin/enquiries?type=${t.type}`} className="hover:text-secondary">{LEAD_TYPE_LABELS[t.type]}</Link>
                      <span className="font-semibold tabular">{t.n}</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-offwhite">
                      <div className="h-2 rounded-full bg-secondary" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>
          <Panel title="Recent activity" actions={<Link href="/admin/activity" className="text-sm font-semibold text-secondary">All</Link>}>
            {stats.recent.length === 0 ? (
              <p className="text-sm text-muted">No activity yet.</p>
            ) : (
              <ul className="space-y-3 text-sm">
                {stats.recent.map((a) => (
                  <li key={a.id}>
                    <span className="font-semibold">{a.actor ?? "System"}</span> {describeAudit(a.action, a.details)}
                    <span className="block text-xs text-muted">{formatDateTime(a.createdAt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
