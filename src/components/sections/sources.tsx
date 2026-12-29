import { ExternalLink } from "lucide-react";
import { formatDate } from "@/lib/utils";

export function SourceList({
  sources,
  lastReviewed,
  published,
}: {
  sources: { title: string; url: string }[];
  lastReviewed?: string | null;
  published?: Date | null;
}) {
  return (
    <aside className="rounded-card border border-line bg-white p-6">
      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {published !== undefined && (
          <div>
            <dt className="text-muted">Published</dt>
            <dd className="font-semibold text-ink">{formatDate(published)}</dd>
          </div>
        )}
        {lastReviewed && (
          <div>
            <dt className="text-muted">Last reviewed</dt>
            <dd className="font-semibold text-ink">{formatDate(lastReviewed)}</dd>
          </div>
        )}
      </dl>
      {sources.length > 0 && (
        <>
          <h2 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider text-ink">Sources</h2>
          <ul className="mt-3 space-y-2">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-sm text-secondary hover:underline">
                  {s.title} <ExternalLink aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-5 text-xs leading-5 text-muted">
        Carbon market rules change. Always check the official source before relying on this information. This is general information, not legal or investment advice.
      </p>
    </aside>
  );
}
