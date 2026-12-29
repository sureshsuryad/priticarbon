import { eq } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { LEAD_STATUS_LABELS } from "@/lib/constants";
import { getDb } from "@/lib/db";
import { leadNotes, leads, users } from "@/lib/db/schema";
import { leadUpdateSchema } from "@/lib/validation/admin";

/** PATCH /api/admin/leads/:id — change status and/or assignment. */
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = leadUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const db = await getDb();

  const [lead] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!lead) return error(404, "Lead not found.");

  const changes: Partial<typeof leads.$inferInsert> = {};
  const history: { kind: "status" | "assignment"; body: string }[] = [];

  if (parsed.data.status && parsed.data.status !== lead.status) {
    changes.status = parsed.data.status;
    history.push({ kind: "status", body: `Status changed from ${LEAD_STATUS_LABELS[lead.status]} to ${LEAD_STATUS_LABELS[parsed.data.status]}` });
  }
  if (parsed.data.assignedToId !== undefined && parsed.data.assignedToId !== lead.assignedToId) {
    let name = "nobody";
    if (parsed.data.assignedToId) {
      const [u] = await db.select({ name: users.name, active: users.active }).from(users).where(eq(users.id, parsed.data.assignedToId));
      if (!u || !u.active) return error(422, "That team member does not exist or is inactive.");
      name = u.name;
    }
    changes.assignedToId = parsed.data.assignedToId;
    history.push({ kind: "assignment", body: `Assigned to ${name}` });
  }
  if (!history.length) return json({ ok: true });

  await db.transaction(async (tx) => {
    await tx.update(leads).set(changes).where(eq(leads.id, id));
    await tx.insert(leadNotes).values(history.map((h) => ({ ...h, leadId: id, authorId: g.user.id })));
  });
  await audit(db, { actorId: g.user.id, action: "lead_updated", entityType: "lead", entityId: id, details: { reference: lead.reference, ...changes } });
  return json({ ok: true });
}
