import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { ProjectForm } from "@/components/admin/project-form";
import { DefinitionList, Panel } from "@/components/admin/ui";
import { ProjectStatusBadge } from "@/components/ui/status-badge";
import { requireUser } from "@/lib/auth";
import { IMPLEMENTATION_STATUS_LABELS, LAND_OWNERSHIP_LABELS, PROJECT_CATEGORY_LABELS, PROJECT_STATUS_LABELS } from "@/lib/constants";
import { getDb } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { formatDate, humanize } from "@/lib/utils";

export const metadata: Metadata = { title: "Project" };

export default async function ProjectPage({ params }: PageProps<"/admin/projects/[id]">) {
  await requireUser();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const db = await getDb();
  const project = await db.query.projects.findFirst({
    where: eq(projects.id, id),
    with: {
      organisation: true,
      lead: { columns: { id: true, reference: true } },
      milestones: { with: { createdBy: { columns: { name: true } } }, orderBy: (m, { desc }) => [desc(m.createdAt)] },
    },
  });
  if (!project) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/projects" className="text-sm text-muted hover:text-primary">← Projects</Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <ProjectStatusBadge status={project.status} />
        </div>
        {project.lead && (
          <p className="mt-1 text-sm text-muted">
            From enquiry <Link href={`/admin/enquiries/${project.lead.id}`} className="font-mono text-secondary hover:underline">{project.lead.reference}</Link>
          </p>
        )}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Panel title="Status and quantities">
            <ProjectForm
              id={project.id}
              status={project.status}
              registryProjectId={project.registryProjectId}
              quantities={{
                estimatedAnnualReductions: project.estimatedAnnualReductions,
                verifiedReductions: project.verifiedReductions,
                creditsIssued: project.creditsIssued,
                creditsTransferred: project.creditsTransferred,
                creditsRetired: project.creditsRetired,
              }}
            />
          </Panel>
          <Panel title="Project details">
            <DefinitionList
              items={[
                { label: "Organisation", value: project.organisation?.name },
                { label: "Category", value: PROJECT_CATEGORY_LABELS[project.category] },
                { label: "Location", value: `${project.location}${project.country ? `, ${project.country}` : ""}` },
                { label: "Land / facility ownership", value: project.landOwnership ? LAND_OWNERSHIP_LABELS[project.landOwnership as keyof typeof LAND_OWNERSHIP_LABELS] ?? humanize(project.landOwnership) : null },
                { label: "Implementation status", value: project.implementationStatus ? IMPLEMENTATION_STATUS_LABELS[project.implementationStatus as keyof typeof IMPLEMENTATION_STATUS_LABELS] ?? humanize(project.implementationStatus) : null },
                { label: "Existing programme", value: project.existingProgramme },
                { label: "Monitoring data", value: project.monitoringData },
              ]}
            />
          </Panel>
        </div>
        <Panel title="Milestones">
          {project.milestones.length === 0 ? (
            <p className="text-sm text-muted">No status changes yet. Changing the status records a milestone here.</p>
          ) : (
            <ol className="space-y-4">
              {project.milestones.map((m) => (
                <li key={m.id} className="text-sm">
                  <p className="font-semibold">{PROJECT_STATUS_LABELS[m.status]}</p>
                  {m.note && <p className="text-muted">{m.note}</p>}
                  <p className="text-xs text-muted">{formatDate(m.achievedOn)} · {m.createdBy?.name ?? "—"}</p>
                </li>
              ))}
            </ol>
          )}
        </Panel>
      </div>
    </div>
  );
}
