import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import { Container } from "@/components/layout/container";
import { Notice } from "@/components/sections/cards";
import { SourceList } from "@/components/sections/sources";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { getPublishedArticle } from "@/lib/articles";
import { site } from "@/lib/site";
import { article as articleData } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/knowledge/[slug]">, parent: ResolvingMetadata): Promise<Metadata> {
  const article = await getPublishedArticle((await params).slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "en_IN",
      url: "./",
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt?.toISOString(),
      images: (await parent).openGraph?.images, // The site's own share picture.
    },
  };
}

export default function ArticlePage({ params }: PageProps<"/knowledge/[slug]">) {
  return (
    <Suspense fallback={<Container className="py-20"><div className="h-96 animate-pulse bg-sage-soft" /></Container>}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getPublishedArticle((await params).slug);
  if (!article) notFound();

  return (
    <article>
      <JsonLd data={articleData(article)} />
      <header className="bg-sage-soft">
        <Container className="pb-20 pt-8 lg:pb-24">
          <Breadcrumbs items={[{ label: "Knowledge Centre", href: "/knowledge" }, { label: article.title }]} />
          <p className="mt-4 font-semibold text-secondary">{article.category}</p>
          <h1 className="mt-4 max-w-5xl text-title">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-lead text-muted">{article.summary}</p>
        </Container>
      </header>
      <Container className="split-aside py-section">
        <div className="prose-pc">
          {/* Markdown is rendered without raw HTML, so article content cannot inject scripts. */}
          <ReactMarkdown
            components={{
              a: ({ href, children }) => (
                <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
              ),
            }}
          >
            {article.body}
          </ReactMarkdown>
        </div>
        <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          {site.isSample && <Notice tone="warning" title="Sample article">Shown to check the layout. It has not been reviewed yet, and the date is a dummy.</Notice>}
          {article.isRegulatory && (
            <Notice tone="warning" title="Regulatory content">
              Regulations change. Check the sources and review date below before relying on this article.
            </Notice>
          )}
          <SourceList sources={article.sources} lastReviewed={article.lastReviewedAt} published={article.publishedAt} />
        </div>
      </Container>
    </article>
  );
}
