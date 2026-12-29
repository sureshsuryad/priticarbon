import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlesSkeleton, LatestArticles } from "@/components/sections/latest-articles";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";

export const metadata: Metadata = {
  title: "Knowledge Centre",
  description: "Articles, explainers and market updates on carbon credits, India's carbon market and carbon project development.",
};

export default function KnowledgePage() {
  return (
    <>
      <PageHero eyebrow="Knowledge Centre" title="Carbon markets, explained" intro="Plain-language explainers and market updates. Regulatory articles show when they were published and last reviewed, with links to official sources." breadcrumbs={[{ label: "Knowledge Centre" }]} />
      <Section>
        <Suspense fallback={<ArticlesSkeleton count={6} />}>
          <LatestArticles limit={60} />
        </Suspense>
      </Section>
    </>
  );
}
