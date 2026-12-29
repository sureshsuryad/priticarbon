import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items, tone = "default" }: { items: { label: string; href?: string }[]; tone?: "default" | "light" }) {
  return (
    <nav aria-label="Breadcrumb" className={tone === "light" ? "text-sm text-white/60 [&_a:hover]:text-white [&_[aria-current]]:text-white/90" : "text-sm text-muted"}>
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-primary">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight aria-hidden className="size-3.5" />
            {item.href ? (
              <Link href={item.href} className="hover:text-primary">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
