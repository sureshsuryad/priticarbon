import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export type ArticleSummary = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: Date | null;
};

/** One row of the article index. */
export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link href={`/knowledge/${article.slug}`} className="group relative isolate grid gap-3 border-b border-primary/15 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6">
      <span aria-hidden className="absolute -inset-x-3 inset-y-0 -z-10 origin-bottom scale-y-0 bg-sage-soft transition-transform duration-500 ease-out-expo group-hover:scale-y-100 sm:-inset-x-5" />
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-secondary sm:col-span-2">{article.category}</span>
      <span className="sm:col-span-7">
        <span className="block font-display text-2xl font-bold leading-tight text-primary [font-stretch:84%] sm:text-[2rem]">{article.title}</span>
        <span className="mt-2 block max-w-2xl leading-7 text-muted">{article.summary}</span>
      </span>
      <span className="flex items-center justify-between gap-4 text-sm text-muted sm:col-span-3 sm:justify-end">
        {formatDate(article.publishedAt)}
        <span className="flex size-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </span>
    </Link>
  );
}
