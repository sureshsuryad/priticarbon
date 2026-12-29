import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, DataTable } from "@/components/admin/ui";
import { ProjectStatusBadge } from "@/components/ui/status-badge";
import { listProjects } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth";
import { PROJECT_CATEGORY_LABELS, PROJECT_STATUSES, PROJECT_STATUS_LABELS } from "@/lib/constants";
import { cn, formatDate, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage({ searchParams }: PageProps<"/admin/projects">) {
  await requireUser();
  const status = (await searchParams).status;
  const current = typeof status === "string" ? status : undefined;
  const projects = await listProjects(current);

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Project submissions" description="Potential carbon projects from project enquiries, and their development status." />
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        <Link href="/admin/projects" className={cn("rounded-full border px-3 py-1", !current ? "border-primary bg-primary text-white" : "border-line bg-white")}>All</Link>
        {PROJECT_STATUSES.map((s) => (
          <Link key={s} href={`/admin/projects?status=${s}`} className={cn("rounded-full border px-3 py-1", current === s ? "border-primary bg-primary text-white" : "border-line bg-white")}>
            {PROJECT_STATUS_LABELS[s]}
          </Link>
        ))}
      </nav>
      <DataTable head={["Project", "Organisation", "Category", "Location", "Estimated / yr", "Issued", "Status", "Submitted"]} empty={projects.length === 0}>
        {projects.map((p) => (
          <tr key={p.id}>
            <td><Link href={`/admin/projects/${p.id}`} className="font-semibold text-secondary hover:underline">{p.name}</Link>{p.lead && <span className="block font-mono text-xs text-muted">{p.lead.reference}</span>}</td>
            <td>{p.organisation?.name ?? "—"}</td>
            <td>{PROJECT_CATEGORY_LABELS[p.category]}</td>
            <td>{p.location}</td>
            <td className="tabular">{formatNumber(p.estimatedAnnualReductions)}</td>
            <td className="tabular">{formatNumber(p.creditsIssued)}</td>
            <td><ProjectStatusBadge status={p.status} /></td>
            <td className="whitespace-nowrap text-muted">{formatDate(p.createdAt)}</td>
          </tr>
        ))}
      </DataTable>
    </div>
  );
}
