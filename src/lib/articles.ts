import "server-only";
import { SEED_ARTICLES } from "@/content/seed-articles";
import { and, desc, eq, isNotNull } from "drizzle-orm";
import { getDb } from "./db";
import { articles } from "./db/schema";
import { site } from "./site";

/**
 * On Vercel the embedded database cannot run, so until DATABASE_URL is set there
 * are no articles to read. Pages then show their empty state instead of crashing.
 * A real database that fails still throws, so genuine faults stay visible.
 */
const databaseMissing = () => Boolean(process.env.VERCEL) && !process.env.DATABASE_URL;

/** While dummy details are on and no database is connected, the unreviewed starter articles stand in. Never on the live site. */
const samples = () =>
  site.isSample && !process.env.DATABASE_URL
    ? SEED_ARTICLES.map((a, i) => ({ ...a, publishedAt: new Date(Date.UTC(2027, 0, SEED_ARTICLES.length - i)), lastReviewedAt: null }))
    : null;

const summaryColumns = {
  slug: articles.slug,
  title: articles.title,
  summary: articles.summary,
  category: articles.category,
  publishedAt: articles.publishedAt,
};

export async function getPublishedArticles(limit?: number) {
  const sample = samples();
  if (sample) return sample.slice(0, limit);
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
  const sample = samples();
  if (sample) return sample.find((a) => a.slug === slug) ?? null;
  if (databaseMissing()) return null;
  const db = await getDb();
  const [row] = await db
    .select()
    .from(articles)
    .where(and(eq(articles.slug, slug), eq(articles.status, "published")))
    .limit(1);
  return row ?? null;
}
