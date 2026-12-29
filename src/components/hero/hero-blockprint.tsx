import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlockPrintMotion } from "./blockprint-motion";
import { HERO_INTRO, HERO_STARTS } from "./starts";

const C = { leaf: "#1d4a32", deep: "#12301f", cream: "#f2e7d2", clay: "#c4572a", clayLight: "#ee9466" };

function W({ children, className }: { children: ReactNode; className?: string }) {
  return <span data-word data-reveal className={cn("inline-block", className)}>{children}</span>;
}

/** One hand-block-print style tile: a leaf in a lozenge, seed dots at the corners. Four rotations. */
function Tile({ variant }: { variant: number }) {
  const rot = [0, 90, 45, 135][variant % 4];
  return (
    <svg viewBox="0 0 100 100" className="block h-auto w-full" aria-hidden>
      <rect width="100" height="100" fill={variant % 3 === 1 ? C.leaf : C.cream} />
      <g transform={`rotate(${rot} 50 50)`}>
        <path d="M50 14 C 72 34, 72 66, 50 86 C 28 66, 28 34, 50 14Z" fill={variant % 3 === 1 ? C.cream : C.leaf} />
        <path d="M50 22 V 80" stroke={variant % 3 === 1 ? C.leaf : C.cream} strokeWidth="2.5" />
        <path d="M50 40 L 38 32 M50 52 L 62 44 M50 64 L 38 56" stroke={variant % 3 === 1 ? C.leaf : C.cream} strokeWidth="2" strokeLinecap="round" />
      </g>
      {[[10, 10], [90, 10], [10, 90], [90, 90]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={C.clay} />)}
    </svg>
  );
}

export function HeroBlockPrint() {
  const cols = 4, rows = 5;
  return (
    <BlockPrintMotion>
      <section className="relative isolate overflow-hidden" style={{ background: C.cream, color: C.deep, ["--clay" as string]: C.clayLight }}>
        <div className="relative grid lg:min-h-[calc(100svh-11rem)] lg:grid-cols-12">
          <div data-panel data-reveal className="relative flex flex-col justify-between gap-10 px-5 pb-12 pt-10 sm:px-10 lg:col-span-7 lg:px-14 lg:pb-12 lg:pt-12" style={{ background: C.leaf, color: C.cream }}>
            <p data-fade data-reveal className="text-[0.7rem] font-semibold uppercase tracking-[0.22em]" style={{ color: C.clayLight }}>
              Carbon market services · Starting in India
            </p>
            <h1 className="font-bricolage text-[clamp(2.9rem,6.8vw,7.25rem)] font-extrabold leading-[0.86] tracking-[-0.045em]" style={{ color: C.cream }}>
              <W>Carbon</W> <W>markets.</W>
              <br />
              <W className="text-[color:var(--clay)]">Clearer</W> <W className="text-[color:var(--clay)]">opportunities.</W>
            </h1>
            <div>
              <p data-fade data-reveal className="max-w-xl text-lg leading-8 opacity-85">{HERO_INTRO}</p>
              <div data-fade data-reveal className="mt-8 flex flex-wrap gap-3">
                <Link href="/services" className="group inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold transition-transform hover:-translate-y-0.5" style={{ background: C.clay, color: C.cream }}>
                  Explore our services <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center rounded-full px-6 font-semibold ring-2 ring-inset transition-colors hover:bg-[#f2e7d2]/10" style={{ color: C.cream, ["--tw-ring-color" as string]: C.cream }}>
                  Contact PritiCarbon
                </Link>
              </div>
            </div>
          </div>

          <div aria-hidden className="relative overflow-hidden max-lg:h-[46vw] lg:col-span-5">
            <div className="absolute inset-0 -top-[10%] grid gap-2 p-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
              {Array.from({ length: cols }, (_, c) => (
                <div key={c} data-col className="flex flex-col gap-2">
                  {Array.from({ length: rows + 1 }, (_, r) => (
                    <div key={r} data-tile data-reveal><Tile variant={c * 3 + r * 2} /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div data-seal data-reveal aria-hidden className="pointer-events-none absolute left-[58.333%] top-[46%] z-10 hidden size-[min(21vw,19rem)] -translate-x-1/2 -translate-y-1/2 lg:block">
              <svg data-seal-spin viewBox="0 0 200 200" className="h-full w-full drop-shadow-xl">
                <circle cx="100" cy="100" r="96" fill={C.clay} />
                <circle cx="100" cy="100" r="78" fill="none" stroke={C.cream} strokeWidth="2" strokeDasharray="3 7" />
                {Array.from({ length: 12 }, (_, i) => (
                  <path key={i} d="M100 36 C 110 50, 110 62, 100 74 C 90 62, 90 50, 100 36Z" fill={C.cream} transform={`rotate(${i * 30} 100 100)`} />
                ))}
                <circle cx="100" cy="100" r="14" fill={C.leaf} />
              </svg>
            </div>
        </div>

        <nav aria-label="Where are you starting from?" className="border-t-2" style={{ borderColor: C.deep }}>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
            {HERO_STARTS.map((s, i) => (
              <li key={s.href} className="border-b-2 sm:odd:border-r-2 lg:border-b-0 lg:border-r-2 lg:last:border-r-0" style={{ borderColor: C.deep }}>
                <Link href={s.href} data-cell data-reveal className="group relative isolate flex items-center gap-4 px-5 py-6 sm:px-8 lg:py-8">
                  <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-out-expo group-hover:scale-x-100" style={{ background: C.clay }} />
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-bricolage text-sm font-bold transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-[#f2e7d2] group-hover:text-[#f2e7d2]" style={{ borderColor: C.deep }}>
                    {i + 1}
                  </span>
                  <span className="transition-colors group-hover:text-[#f2e7d2]">
                    <span className="block font-bricolage text-xl font-bold leading-tight">{s.label}</span>
                    <span className="mt-0.5 block text-sm opacity-70">{s.sub}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>
    </BlockPrintMotion>
  );
}
