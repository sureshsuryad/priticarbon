import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { FieldMotion } from "./field-motion";
import { HERO_INTRO, HERO_STARTS } from "./starts";

function Word({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className="-mb-[0.06em] inline-block overflow-hidden pb-[0.06em] align-bottom">
      <span data-word data-reveal className={cn("inline-block", className)}>{children}</span>
    </span>
  );
}

/** Rice-terrace landscape drawn in greens; stands in until a real photograph is supplied. */
function TerracePlaceholder() {
  const bands = [
    { y: 300, c: "#5f9b55", a: 70 },
    { y: 380, c: "#4c8a47", a: 60 },
    { y: 455, c: "#3e7a3d", a: 55 },
    { y: 525, c: "#336b35", a: 50 },
    { y: 590, c: "#295c2d", a: 44 },
    { y: 650, c: "#204d26", a: 40 },
    { y: 705, c: "#18401f", a: 34 },
    { y: 755, c: "#123419", a: 30 },
  ];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe3c8" />
          <stop offset="1" stopColor="#8fbf7e" />
        </linearGradient>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" /></filter>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <path d="M0 260 C 240 200, 420 250, 640 215 S 1080 160, 1300 205 S 1520 240, 1600 220 V900 H0Z" fill="#a9cf98" opacity="0.7" />
      {bands.map((b, i) => (
        <g key={i}>
          <path
            d={`M0 ${b.y} C ${260 + i * 30} ${b.y - b.a}, ${520 - i * 20} ${b.y + b.a * 0.6}, 800 ${b.y - b.a * 0.2} S ${1300 + i * 15} ${b.y - b.a}, 1600 ${b.y - b.a * 0.4} V900 H0Z`}
            fill={b.c}
          />
          <path
            d={`M0 ${b.y} C ${260 + i * 30} ${b.y - b.a}, ${520 - i * 20} ${b.y + b.a * 0.6}, 800 ${b.y - b.a * 0.2} S ${1300 + i * 15} ${b.y - b.a}, 1600 ${b.y - b.a * 0.4}`}
            fill="none"
            stroke="#d9efc9"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
        </g>
      ))}
      <rect width="1600" height="900" filter="url(#grain)" />
    </svg>
  );
}

export function HeroField({ photo }: { photo?: { src: string; srcSet?: string; credit: string } }) {
  return (
    <FieldMotion>
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-[var(--color-primary)] text-white">
        <div data-media data-reveal className="absolute inset-0 -z-10 overflow-hidden">
          <div data-media-inner className="absolute inset-0 scale-[1.12]">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="100vw"
                alt=""
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            ) : (
              <TerracePlaceholder />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1d13] via-[#0a1d13]/55 to-[#0a1d13]/10" />
        </div>

        <Container className="flex flex-1 flex-col justify-end pb-8 pt-16 sm:pb-10">
          <div data-fade data-reveal className="mb-6 flex items-center justify-between gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-white/75">
            <span>Carbon market services · India</span>
            <span className="hidden sm:inline">{photo ? photo.credit : "Illustration"}</span>
          </div>
          <h1 data-title className="font-display text-[clamp(2.7rem,8.4vw,9.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-white" style={{ fontStretch: "72%" }}>
            <Word>Carbon</Word> <Word>markets.</Word>
            <br />
            <Word className="text-[var(--color-accent-light)]">Clearer</Word> <Word className="text-[var(--color-accent-light)]">opportunities.</Word>
          </h1>
          <div className="mt-7 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:items-end">
            <p data-fade data-reveal className="max-w-lg text-lg leading-8 text-white/85 lg:col-span-6">{HERO_INTRO}</p>
            <div data-fade data-reveal className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
              <Link href="/services" className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-accent-light)]">
                Explore our services <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/contact" className="inline-flex h-12 items-center rounded-full px-6 font-semibold text-white ring-1 ring-inset ring-white/50 transition-colors hover:bg-white/10">
                Contact PritiCarbon
              </Link>
            </div>
          </div>
        </Container>

        <nav aria-label="Where are you starting from?" className="border-t border-white/20 bg-[#0a1d13]/60 backdrop-blur-sm">
          <ol className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_STARTS.map((s, i) => (
              <li key={s.href} className="overflow-hidden border-white/15 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0">
                <Link href={s.href} data-cell data-reveal className="group relative isolate flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:py-7">
                  <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[var(--color-accent-light)] transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                  <span>
                    <span className="tabular block text-xs text-white/60 transition-colors group-hover:text-[var(--color-primary)]/70">0{i + 1}</span>
                    <span className="mt-1 block font-display text-xl font-bold uppercase transition-colors group-hover:text-[var(--color-primary)]" style={{ fontStretch: "85%" }}>{s.label}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-all duration-500 group-hover:rotate-45 group-hover:text-[var(--color-primary)]" />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>
    </FieldMotion>
  );
}
