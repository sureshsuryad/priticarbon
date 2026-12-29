import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Editorial item with a ruled top edge (services, audiences, industries). Not a boxed card. */
export function IconCard({
  icon: Icon,
  title,
  children,
  href,
  cta,
  className,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  href?: string;
  cta?: string;
  className?: string;
}) {
  const body = (
    <>
      <span aria-hidden className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-secondary transition-transform duration-700 ease-out-expo group-hover:scale-x-100 [.on-dark_&]:bg-accent-light" />
      <Icon aria-hidden strokeWidth={1.5} className="size-7 text-secondary [.on-dark_&]:text-accent-light" />
      <h3 className="mt-6 text-2xl leading-tight [font-stretch:84%]">{title}</h3>
      <div className="mt-3 flex-1 leading-7 text-muted [.on-dark_&]:text-white/70">{children}</div>
      {href && (
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary [.on-dark_&]:text-white">
          <span className="link-draw">{cta ?? "Learn more"}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
        </span>
      )}
    </>
  );
  const classes = cn("group relative flex h-full flex-col border-t border-primary/20 pt-7 [.on-dark_&]:border-white/20", className);
  return href ? (
    <Link href={href} data-card data-anim="batch" data-reveal className={classes}>{body}</Link>
  ) : (
    <div data-card data-anim="batch" data-reveal className={classes}>{body}</div>
  );
}

export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-primary/10 border-y border-primary/10", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 py-3.5 leading-7">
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
