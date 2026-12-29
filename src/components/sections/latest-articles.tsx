import { getPublishedArticles } from "@/lib/articles";
import { ArticleCard } from "./article-card";

/** Reads the database at request time: render inside <Suspense>. */
export async function LatestArticles({ limit = 3 }: { limit?: number }) {
  const items = await getPublishedArticles(limit);
  if (items.length === 0) {
    return (
      <p className="border-y border-primary/15 py-10 text-lg text-muted">
        Our first explainers are being reviewed and will be published here soon.
      </p>
    );
  }
  return (
    <div className="border-t border-primary/15">
      {items.map((a) => (
        <ArticleCard key={a.slug} article={a} />
      ))}
    </div>
  );
}

export function ArticlesSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="border-t border-primary/15" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-36 animate-pulse border-b border-primary/15 bg-sage-soft/60" />
      ))}
    </div>
  );
}
