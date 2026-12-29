import { eq } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { projectMilestones, projects } from "@/lib/db/schema";
import { projectUpdateSchema } from "@/lib/validation/admin";

/** PATCH /api/admin/projects/:id — update status (recorded as a milestone) and quantities. */
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/projects/[id]">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = projectUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const { statusNote, ...changes } = parsed.data;

  // Guard against the most common mistake: issued credits on a project that is not issued.
  if (changes.creditsIssued && changes.status && !["credits_issued", "retired"].includes(changes.status))
    return error(422, "Issued credits can only be recorded when the status is Credits issued or Retired.", {
      creditsIssued: ["Set the status to Credits issued first."],
    });

  const db = await getDb();
  const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  if (!project) return error(404, "Project not found.");
  const nextStatus = changes.status ?? project.status;
  const issued = changes.creditsIssued !== undefined ? changes.creditsIssued : project.creditsIssued;
  if (issued && !["credits_issued", "retired"].includes(nextStatus))
    return error(422, "Issued credits can only be recorded when the status is Credits issued or Retired.", {
      creditsIssued: ["Set the status to Credits issued first."],
    });

  await db.transaction(async (tx) => {
    await tx.update(projects).set(changes).where(eq(projects.id, id));
    if (changes.status && changes.status !== project.status) {
      await tx.insert(projectMilestones).values({
        projectId: id,
        status: changes.status,
        note: statusNote || null,
        achievedOn: new Date().toISOString().slice(0, 10),
        createdById: g.user.id,
      });
    }
  });
  await audit(db, { actorId: g.user.id, action: "project_updated", entityType: "project", entityId: id, details: changes });
  return json({ ok: true });
}
