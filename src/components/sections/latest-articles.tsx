import { getPublishedArticles } from "@/lib/articles";
import { Container } from "../layout/container";
import { ButtonLink } from "../ui/button";
import { ArticleCard } from "./article-card";
import { RuledList } from "./cards";

/** Homepage section with the newest articles. Nothing shows until one is published. */
export async function HomeArticles() {
  const items = await getPublishedArticles(3);
  if (items.length === 0) return null;
  return (
    <section className="py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-heading">Learn how carbon markets work</h2>
          <ButtonLink href="/knowledge" variant="secondary">All articles</ButtonLink>
        </div>
        <div className="mt-stack border-t border-primary/15">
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
      <>
        <h2 className="max-w-3xl text-heading">Start with these guides</h2>
        <p className="mt-6 max-w-2xl text-lead text-muted">Our first articles are still being reviewed. These pages cover the basics today.</p>
        <RuledList
          className="mt-stack"
          items={[
            { title: "How carbon markets work", text: "Compliance and voluntary markets, and the steps from a project to a retired credit.", href: "/carbon-markets" },
            { title: "India's Carbon Credit Trading Scheme", text: "The compliance mechanism, the offset mechanism and Carbon Credit Certificates, with official sources.", href: "/carbon-markets/india" },
            { title: "International voluntary markets", text: "Standards, registries, independent checks and the questions buyers ask.", href: "/carbon-markets/international" },
          ]}
        />
      </>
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
