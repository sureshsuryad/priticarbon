import type { ReactNode } from "react";
import { Breadcrumbs } from "../ui/breadcrumbs";
import { Container } from "../layout/container";

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <GridPattern />
      <Container className="relative py-14 sm:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="mt-6 max-w-3xl">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-secondary">{eyebrow}</p>}
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] sm:text-5xl">{title}</h1>
          {intro && <div className="mt-5 text-lg leading-8 text-muted">{intro}</div>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function GridPattern() {
  return (
    <svg aria-hidden className="absolute inset-0 h-full w-full stroke-primary/[0.06] [mask-image:radial-gradient(ellipse_at_top_right,white,transparent_70%)]">
      <defs>
        <pattern id="pc-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pc-grid)" />
    </svg>
  );
}
