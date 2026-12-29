import { eq } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { leadNotes, leads } from "@/lib/db/schema";
import { leadNoteSchema } from "@/lib/validation/admin";

/** POST /api/admin/leads/:id/notes — add an internal note. */
export async function POST(request: Request, ctx: RouteContext<"/api/admin/leads/[id]/notes">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = leadNoteSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const db = await getDb();
  const [lead] = await db.select({ reference: leads.reference }).from(leads).where(eq(leads.id, id));
  if (!lead) return error(404, "Lead not found.");
  await db.insert(leadNotes).values({ leadId: id, authorId: g.user.id, kind: "note", body: parsed.data.body });
  await db.update(leads).set({ updatedAt: new Date() }).where(eq(leads.id, id));
  await audit(db, { actorId: g.user.id, action: "lead_note_added", entityType: "lead", entityId: id, details: { reference: lead.reference } });
  return json({ ok: true }, { status: 201 });
}
