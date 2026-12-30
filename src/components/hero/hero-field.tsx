import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { HeroDrift } from "@/components/motion/scrub";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { cn } from "@/lib/utils";
import { HERO_INTRO, HERO_STARTS } from "./starts";

/**
 * Homepage hero: a white information panel hangs over the lower edge of a full-width photo.
 * The photo settles on load and drifts a little on scroll. The words never move or wait.
 */
export function HeroField() {
  return (
    <section className="relative isolate flex flex-col lg:min-h-[min(calc(100svh-6.5rem),60rem)]">
      <div aria-hidden className="absolute inset-x-0 bottom-60 top-0 -z-10 overflow-hidden bg-primary lg:bottom-16">
        <HeroDrift className="absolute inset-0">
          <div className="settle absolute inset-0">
            <Photo photo={photos.munnar} sizes="100vw" priority />
          </div>
        </HeroDrift>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/55 to-primary/70" />
      </div>

      <Container className="flex flex-1 flex-col justify-end pt-10 sm:pt-32 lg:pt-10">
        <h1 className="font-display text-[8.9vw] font-semibold uppercase !leading-none text-white sm:text-[7.8vw] lg:text-[min(6.9vw,13svh,6.5rem)]">
          Carbon projects
          <br />
          and credits,
          <br />
          explained <br className="sm:hidden" />
          clearly.
        </h1>
        <div className="mt-8 grid border border-primary/20 bg-white lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col items-start justify-between gap-5 p-6 sm:p-8">
            <p className="text-lead">{HERO_INTRO}</p>
            <ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>
          </div>
          <nav aria-label="Where are you starting from?" className="border-primary/20 max-lg:border-t lg:border-l">
            <ul className="grid h-full sm:grid-cols-2">
              {HERO_STARTS.map((s, i) => (
                <li key={s.href} className={cn("border-primary/20", i > 0 && "max-sm:border-t", i > 1 && "sm:border-t", i % 2 === 0 && "sm:border-r")}>
                  <Link
                    href={s.href}
                    className="group flex h-full min-h-14 items-center justify-between gap-4 px-6 py-3 sm:min-h-16 sm:py-4 font-display text-item font-medium text-primary hover:bg-sage-soft focus-visible:-outline-offset-2 sm:px-8"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden className="size-5 shrink-0 text-secondary transition-transform duration-300 group-hover:rotate-45" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
