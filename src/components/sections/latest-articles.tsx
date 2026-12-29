import { getPublishedArticles } from "@/lib/articles";
import { ArticleCard } from "./article-card";

/** Reads the database at request time: render inside <Suspense>. */
export async function LatestArticles({ limit = 3 }: { limit?: number }) {
  const items = await getPublishedArticles(limit);
  if (items.length === 0) {
    return (
      <p className="rounded-card border border-dashed border-line bg-white p-8 text-center text-muted">
        Our first explainers are being reviewed and will be published here soon.
      </p>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((a) => (
        <ArticleCard key={a.slug} article={a} />
      ))}
    </div>
  );
}

export function ArticlesSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 md:grid-cols-3" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-56 animate-pulse rounded-card border border-line bg-white" />
      ))}
    </div>
  );
}
