import "server-only";
import { and, desc, eq, isNotNull } from "drizzle-orm";
import { getDb } from "./db";
import { articles } from "./db/schema";

/**
 * On Vercel the embedded database cannot run, so until DATABASE_URL is set there
 * are no articles to read. Pages then show their empty state instead of crashing.
 * A real database that fails still throws, so genuine faults stay visible.
 */
const databaseMissing = () => Boolean(process.env.VERCEL) && !process.env.DATABASE_URL;

const summaryColumns = {
  slug: articles.slug,
  title: articles.title,
  summary: articles.summary,
  category: articles.category,
  publishedAt: articles.publishedAt,
};

export async function getPublishedArticles(limit?: number) {
  if (databaseMissing()) return [];
  const db = await getDb();
  const q = db
    .select(summaryColumns)
    .from(articles)
    .where(and(eq(articles.status, "published"), isNotNull(articles.publishedAt)))
    .orderBy(desc(articles.publishedAt));
  return limit ? q.limit(limit) : q;
}

export async function getPublishedArticle(slug: string) {
  if (databaseMissing()) return null;
  const db = await getDb();
  const [row] = await db
    .select()
    .from(articles)
    .where(and(eq(articles.slug, slug), eq(articles.status, "published")))
    .limit(1);
  return row ?? null;
}
