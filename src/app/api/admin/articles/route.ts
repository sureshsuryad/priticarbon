import { eq } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import { articleSchema } from "@/lib/validation/admin";

/** POST /api/admin/articles — create (and optionally publish) an article. */
export async function POST(request: Request) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const parsed = articleSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const d = parsed.data;
  if (d.status === "published" && d.isRegulatory && (!d.lastReviewedAt || d.sources.length === 0))
    return error(422, "Regulatory articles need a last-reviewed date and at least one source before publishing.");
  const db = await getDb();
  const [existing] = await db.select({ id: articles.id }).from(articles).where(eq(articles.slug, d.slug));
  if (existing) return error(422, "That URL slug is already used.", { slug: ["Already used by another article"] });
  const [row] = await db
    .insert(articles)
    .values({ ...d, lastReviewedAt: d.lastReviewedAt ?? null, publishedAt: d.status === "published" ? new Date() : null, authorId: g.user.id })
    .returning({ id: articles.id });
  await audit(db, { actorId: g.user.id, action: d.status === "published" ? "article_published" : "article_created", entityType: "article", entityId: row!.id, details: { title: d.title } });
  return json({ id: row!.id }, { status: 201 });
}
