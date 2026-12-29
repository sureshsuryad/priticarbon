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
    <aside className="border-t-2 border-primary pt-6">
      <dl className="mb-6 empty:hidden grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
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
          <h2 className="text-item">Sources</h2>
          <ul className="mt-2">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="block py-2.5 leading-6 text-secondary hover:underline">
                  {s.title} <ExternalLink aria-hidden className="ml-1 inline size-4 align-[-0.15em]" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-6 max-w-lg text-sm leading-6 text-muted">
        Carbon market rules change. Always check the official source before relying on this information. This is general information, not legal or investment advice.
      </p>
    </aside>
  );
}
