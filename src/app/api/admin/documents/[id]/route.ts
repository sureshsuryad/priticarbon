import { eq } from "drizzle-orm";
import { z } from "zod";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { projectDocuments } from "@/lib/db/schema";
import { getObject } from "@/lib/storage";

/** GET /api/admin/documents/:id — download a private document (signed-in team only). */
export async function GET(request: Request, ctx: RouteContext<"/api/admin/documents/[id]">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  if (!z.uuid().safeParse(id).success) return error(404, "Not found.");
  const db = await getDb();
  const [doc] = await db.select().from(projectDocuments).where(eq(projectDocuments.id, id));
  if (!doc) return error(404, "Not found.");
  const bytes = await getObject(doc.storageKey);
  await audit(db, { actorId: g.user.id, action: "document_downloaded", entityType: "document", entityId: id, details: { name: doc.originalName, leadId: doc.leadId } });
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": doc.contentType,
      // Always download, never render inline: uploaded files are untrusted.
      "Content-Disposition": `attachment; filename="${doc.originalName.replace(/"/g, "")}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
      "Content-Security-Policy": "sandbox",
    },
  });
}

const reviewSchema = z.object({ reviewStatus: z.enum(["pending", "reviewed", "rejected"]) });

/** PATCH /api/admin/documents/:id — record the document review outcome. */
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/documents/[id]">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = reviewSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const db = await getDb();
  const [doc] = await db.update(projectDocuments).set(parsed.data).where(eq(projectDocuments.id, id)).returning({ name: projectDocuments.originalName });
  if (!doc) return error(404, "Not found.");
  await audit(db, { actorId: g.user.id, action: "document_reviewed", entityType: "document", entityId: id, details: { name: doc.name, ...parsed.data } });
  return json({ ok: true });
}
