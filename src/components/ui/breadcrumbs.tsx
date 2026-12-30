import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbList } from "@/lib/structured-data";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items, tone = "default" }: { items: { label: string; href?: string }[]; tone?: "default" | "light" }) {
  return (
    <nav aria-label="Breadcrumb" className={tone === "light" ? "text-sm text-white/60 [&_a:hover]:text-white [&_[aria-current]]:text-white/90" : "text-sm text-muted"}>
      <JsonLd data={breadcrumbList(items)} />
      <ol className="flex flex-wrap items-center gap-x-1">
        <li>
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-primary hover:underline">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight aria-hidden className="size-3.5" />
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-primary hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
