import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card with an icon, used for services, audiences and industries. */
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
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-sage text-primary">
        <Icon aria-hidden className="size-5" />
      </span>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <div className="mt-2 flex-1 text-[0.9375rem] leading-7 text-muted">{children}</div>
      {href && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary group-hover:gap-2.5 transition-all">
          {cta ?? "Learn more"} <ArrowRight aria-hidden className="size-4" />
        </span>
      )}
    </>
  );
  const classes = cn(
    "group flex h-full flex-col rounded-card border border-line bg-white p-6 transition",
    href && "hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-lg",
    className,
  );
  return href ? (
    <Link href={href} className={classes}>{body}</Link>
  ) : (
    <div className={classes}>{body}</div>
  );
}

export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-7">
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
        "rounded-xl border p-5 text-sm leading-6",
        tone === "info" ? "border-sage bg-sage-soft text-primary" : "border-amber-200 bg-amber-50 text-amber-950",
      )}
    >
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
