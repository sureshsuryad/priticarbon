import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type RuledItem = { title: string; text: ReactNode; href?: string; cta?: string };

/** Names and explanations between thin lines. A row with an href is one large link. */
export function RuledList({ items, className, heading: Heading = "h3" }: { items: RuledItem[]; className?: string; heading?: "h2" | "h3" }) {
  return (
    <ul className={cn("border-t border-primary/20", className)}>
      {items.map((item) => {
        const body = (
          <>
            <Heading className="text-row transition-colors group-hover:text-secondary lg:col-span-5 lg:pr-8">{item.title}</Heading>
            <div className="max-w-2xl leading-7 text-muted lg:col-span-6">
              {item.text}
              {item.cta && <span className="link-draw mt-3 block font-semibold text-primary">{item.cta}</span>}
            </div>
            {item.href && <ArrowRight aria-hidden className="absolute right-0 top-8 size-5 text-primary transition-transform duration-300 ease-out-expo group-hover:translate-x-1 lg:static lg:justify-self-end" />}
          </>
        );
        const row = "relative grid gap-x-8 gap-y-3 py-8 lg:grid-cols-12 lg:items-baseline lg:py-10";
        return (
          <li key={item.title} className="border-b border-primary/20">
            {item.href ? <Link href={item.href} className={cn("group pr-10 lg:pr-0", row)}>{body}</Link> : <div className={row}>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-primary/10 border-y border-primary/10", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 py-4 leading-7">
          <svg aria-hidden viewBox="0 0 20 20" className="mt-1.5 size-4 shrink-0 fill-secondary">
            <path d="M8.1 14.6 3.5 10l1.4-1.4 3.2 3.2 7-7 1.4 1.4z" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Highlighted note for disclaimers and important caveats. */
export function Notice({ title, children, tone = "info" }: { title?: string; children: ReactNode; tone?: "info" | "warning" }) {
  return (
    <div
      role="note"
      className={cn(
        "border-l-2 py-1 pl-5 text-sm leading-6",
        tone === "info" ? "border-secondary text-ink/85" : "border-warning text-amber-950",
      )}
    >
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
