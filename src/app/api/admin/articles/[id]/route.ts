import { and, eq, ne } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import { articleSchema } from "@/lib/validation/admin";

/** PATCH /api/admin/articles/:id — edit, publish or unpublish. */
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/articles/[id]">) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = articleSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const d = parsed.data;
  if (d.status === "published" && d.isRegulatory && (!d.lastReviewedAt || d.sources.length === 0))
    return error(422, "Regulatory articles need a last-reviewed date and at least one source before publishing.");
  const db = await getDb();
  const [current] = await db.select().from(articles).where(eq(articles.id, id));
  if (!current) return error(404, "Article not found.");
  const [clash] = await db.select({ id: articles.id }).from(articles).where(and(eq(articles.slug, d.slug), ne(articles.id, id)));
  if (clash) return error(422, "That URL slug is already used.", { slug: ["Already used by another article"] });

  const publishedAt = d.status === "published" ? (current.publishedAt ?? new Date()) : null;
  await db.update(articles).set({ ...d, lastReviewedAt: d.lastReviewedAt ?? null, publishedAt }).where(eq(articles.id, id));
  const action = current.status !== d.status ? (d.status === "published" ? "article_published" : "article_unpublished") : "article_updated";
  await audit(db, { actorId: g.user.id, action, entityType: "article", entityId: id, details: { title: d.title } });
  return json({ ok: true });
}

/** DELETE /api/admin/articles/:id — administrators only. */
export async function DELETE(request: Request, ctx: RouteContext<"/api/admin/articles/[id]">) {
  const g = await guardAdmin(request, "admin");
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const db = await getDb();
  const [row] = await db.delete(articles).where(eq(articles.id, id)).returning({ title: articles.title });
  if (!row) return error(404, "Article not found.");
  await audit(db, { actorId: g.user.id, action: "article_deleted", entityType: "article", entityId: id, details: { title: row.title } });
  return json({ ok: true });
}
