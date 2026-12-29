import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/split-words";
import { Breadcrumbs } from "../ui/breadcrumbs";
import { Container } from "../layout/container";

/** Inner-page header: a forest band with a big condensed title and the intro set to one side. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
  image,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  /** Optional background photo (path in /public), shown faintly with parallax. */
  image?: string;
}) {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-primary text-white">
      {image && (
        <div data-anim="parallax" data-speed="8" data-reveal aria-hidden className="absolute inset-0 -z-10 overflow-hidden opacity-25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="h-full w-full scale-110 object-cover" />
        </div>
      )}
      <Container className="relative pb-14 pt-9 sm:pb-20 sm:pt-11">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" />}
        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            {eyebrow && (
              <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent-light">
                <span aria-hidden className="h-px w-8 bg-current opacity-60" />
                {eyebrow}
              </p>
            )}
            <h1 data-anim="lines" data-reveal className="mt-5 text-[clamp(2.6rem,7vw,6.5rem)] text-white"><SplitWords text={title} /></h1>
          </div>
          {(intro || children) && (
            <div data-anim="rise" data-reveal className="lg:col-span-4 lg:pb-2">
              {intro && <div className="text-lg leading-8 text-white/80">{intro}</div>}
              {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
