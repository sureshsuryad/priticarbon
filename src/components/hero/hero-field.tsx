import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { HeroDrift } from "@/components/motion/scrub";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { HERO_INTRO, HERO_STARTS } from "./starts";

/** Homepage hero: the photo settles on load and drifts a little on scroll. The words never move or wait. */
export function HeroField() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-primary text-white">
      <HeroDrift className="absolute inset-0 -z-10">
        <div className="settle absolute inset-0">
          <Photo photo={photos.hills} sizes="100vw" priority />
        </div>
      </HeroDrift>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a1d13] via-[#0a1d13]/55 to-[#0a1d13]/10" />

      <Container className="flex flex-1 flex-col justify-end pb-8 pt-16 sm:pb-10">
        <p className="mb-5 flex items-center justify-between gap-4 text-sm font-medium text-white/80">
          <span>Carbon market services · India</span>
          <span className="hidden sm:inline">Illustrative photo · Unsplash</span>
        </p>
        <h1 className="font-display text-[clamp(2.7rem,7.6vw,7rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-white [font-stretch:72%]">
          Carbon markets.
          <br />
          <span className="text-accent-light">Clearer opportunities.</span>
        </h1>
        <div className="mt-7 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-lg text-lg leading-8 text-white/85 lg:col-span-6">{HERO_INTRO}</p>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Link href="/services" className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-primary hover:bg-accent-light">
              Explore our services <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="inline-flex h-12 items-center rounded-full px-6 font-semibold text-white ring-1 ring-inset ring-white/50 hover:bg-white/10">
              Contact PritiCarbon
            </Link>
          </div>
        </div>
      </Container>

      <nav aria-label="Where are you starting from?" className="border-t border-white/20 bg-[#0a1d13]/70">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STARTS.map((s) => (
            <li key={s.href} className="border-white/15 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Link href={s.href} className="group flex items-center justify-between gap-4 px-5 py-4 text-lg font-semibold hover:bg-accent-light hover:text-primary sm:px-8 lg:py-6">
                {s.label}
                <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
