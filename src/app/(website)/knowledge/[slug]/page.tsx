import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import { Container } from "@/components/layout/container";
import { Notice } from "@/components/sections/cards";
import { SourceList } from "@/components/sections/sources";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getPublishedArticle } from "@/lib/articles";

export async function generateMetadata({ params }: PageProps<"/knowledge/[slug]">): Promise<Metadata> {
  const article = await getPublishedArticle((await params).slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.summary,
    openGraph: { type: "article", title: article.title, description: article.summary, publishedTime: article.publishedAt?.toISOString() },
  };
}

export default function ArticlePage({ params }: PageProps<"/knowledge/[slug]">) {
  return (
    <Suspense fallback={<Container className="py-20"><div className="h-96 animate-pulse rounded-card bg-white" /></Container>}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getPublishedArticle((await params).slug);
  if (!article) notFound();

  return (
    <article>
      <header className="border-b border-line bg-white">
        <Container className="py-14 sm:py-20">
          <Breadcrumbs items={[{ label: "Knowledge Centre", href: "/knowledge" }, { label: article.title }]} />
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-secondary">{article.category}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{article.summary}</p>
        </Container>
      </header>
      <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose-pc max-w-3xl">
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
        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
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
