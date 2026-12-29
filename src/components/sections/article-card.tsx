import Link from "next/link";
import { formatDate } from "@/lib/utils";

export type ArticleSummary = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: Date | null;
};

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link
      href={`/knowledge/${article.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-lg"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{article.category}</p>
      <h3 className="mt-3 text-lg font-bold leading-snug group-hover:text-secondary">{article.title}</h3>
      <p className="mt-2 flex-1 text-[0.9375rem] leading-7 text-muted">{article.summary}</p>
      <p className="mt-5 text-xs text-muted">{formatDate(article.publishedAt)}</p>
    </Link>
  );
}
