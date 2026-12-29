import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { contourRings } from "./contours";
import { HeroMotion } from "./hero-motion";

const starts = [
  { href: "/services/carbon-project-development", label: "I have a project idea", sub: "Submit a project enquiry" },
  { href: "/buyers", label: "I need carbon credits", sub: "Share your credit requirements" },
  { href: "/suppliers", label: "I have credits to offer", sub: "Submit supply details" },
  { href: "/services/corporate-carbon-consulting", label: "I need a carbon strategy", sub: "Talk to us about corporate services" },
];

const ACCENT_RING = 5;

/** One headline line, masked so its text can rise into view. */
function Line({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pr-[0.12em]">
      <span data-line data-reveal className={cn("block origin-bottom-left", className)}>{children}</span>
    </span>
  );
}

export function HomeHero() {
  const rings = contourRings();
  return (
    <HeroMotion>
      <section className="relative isolate overflow-hidden border-b border-line bg-offwhite">
        <div
          data-hero-art
          aria-hidden
          className="pointer-events-none absolute -right-[38vw] -top-[18vw] -z-10 w-[118vw] opacity-80 sm:-right-[20vw] sm:w-[88vw] lg:-right-[9vw] lg:-top-[4vw] lg:w-[64vw] lg:max-w-[1050px] lg:opacity-100"
        >
          <svg viewBox="0 0 1000 1000" className="h-auto w-full">
            {rings.map((r) => (
              <path
                key={r.index}
                data-draw
                pathLength={1000}
                d={r.d}
                fill="none"
                stroke={r.index === ACCENT_RING ? "var(--color-accent)" : "var(--color-primary)"}
                strokeOpacity={r.index === ACCENT_RING ? 0.95 : 0.09 + (r.index % 4 === 0 ? 0.08 : 0)}
                strokeWidth={r.index === ACCENT_RING ? 1.75 : r.index % 4 === 0 ? 1.15 : 0.9}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <g data-fade data-reveal stroke="var(--color-primary)" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke">
              <path d="M520 470v60M490 500h60" />
              <circle cx="520" cy="500" r="5" fill="var(--color-accent)" stroke="none" />
            </g>
          </svg>
        </div>

        <Container className="relative pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
          <p data-fade data-reveal className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted sm:tracking-[0.22em]">
            <span aria-hidden className="h-px w-6 bg-primary/40 sm:w-10" />
            Carbon market services · Starting in India
          </p>

          <h1 data-hero-title className="mt-8 text-[clamp(2.85rem,10.2vw,9.5rem)] leading-[0.9] tracking-[-0.035em] sm:mt-10">
            <Line>Carbon markets.</Line>
            <Line className="italic lg:pl-[1.1em]">Clearer</Line>
            <Line className="italic">
              opportunities<span className="text-accent">.</span>
            </Line>
          </h1>

          <div className="mt-12 grid gap-14 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p data-fade data-reveal className="max-w-md text-lg leading-8 text-ink/80">
                PritiCarbon helps businesses, project developers and carbon-credit buyers explore carbon market opportunities — with clear explanations, honest assessments and no inflated promises.
              </p>
              <div data-fade data-reveal className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <ButtonLink href="/services" size="lg" className="group">
                  Explore our services
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
                </ButtonLink>
                <Link href="/contact" className="link-draw font-medium text-primary">Contact PritiCarbon</Link>
              </div>
            </div>

            <nav aria-labelledby="start-heading" className="lg:col-span-6 lg:col-start-7">
              <p id="start-heading" data-fade data-reveal className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
                Where are you starting from?
              </p>
              <ol className="mt-5">
                {starts.map((s, i) => (
                  <li key={s.href} className="relative">
                    <span data-rule data-reveal aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-primary/20" />
                    <Link
                      href={s.href}
                      data-row
                      data-reveal
                      className="group relative isolate -mx-3 flex items-center gap-5 px-3 py-5 sm:gap-7"
                    >
                      <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-sage-soft transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                      <span className="tabular w-6 self-start pt-2 text-xs text-muted transition-colors group-hover:text-secondary">0{i + 1}</span>
                      <span className="flex-1">
                        <span className="block font-display text-[1.6rem] leading-tight text-primary transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 sm:text-[1.85rem]">
                          {s.label}
                        </span>
                        <span className="mt-1 block text-sm text-muted">{s.sub}</span>
                      </span>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/15 text-primary transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white">
                        <ArrowUpRight aria-hidden className="size-4" />
                      </span>
                    </Link>
                  </li>
                ))}
                <li aria-hidden className="relative h-px">
                  <span data-rule data-reveal className="absolute inset-x-0 top-0 h-px origin-left bg-primary/20" />
                </li>
              </ol>
            </nav>
          </div>
        </Container>
      </section>
    </HeroMotion>
  );
}
