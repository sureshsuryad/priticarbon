import { getPublishedArticles } from "@/lib/articles";
import { Container } from "../layout/container";
import { ButtonLink } from "../ui/button";
import { ArticleCard } from "./article-card";

/** Homepage section with the newest articles. Nothing shows until one is published. */
export async function HomeArticles() {
  const items = await getPublishedArticles(3);
  if (items.length === 0) return null;
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-[clamp(2.1rem,4.4vw,3.75rem)]">Learn how carbon markets work</h2>
          <ButtonLink href="/knowledge" variant="secondary">All articles</ButtonLink>
        </div>
        <div className="mt-12 border-t border-primary/15">
          {items.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </Container>
    </section>
  );
}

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
