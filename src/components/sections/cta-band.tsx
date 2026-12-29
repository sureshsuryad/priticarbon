import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/split-words";
import { Container } from "../layout/container";

/** Closing call to action: full-width forest band over a slowly drifting photograph. */
export function CtaBand({ title, children, actions }: { title: string; children?: ReactNode; actions: ReactNode }) {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-primary text-white">
      <div data-anim="parallax" data-speed="10" data-reveal aria-hidden className="absolute inset-0 -z-10 overflow-hidden opacity-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/green-hills-1200.jpg"
          srcSet="/images/hero/green-hills-1200.jpg 1200w, /images/hero/green-hills-2400.jpg 2400w"
          sizes="100vw"
          alt=""
          loading="lazy"
          className="h-full w-full scale-125 object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/30" />
      <Container className="py-24 sm:py-32 lg:py-40">
        <h2 data-anim="lines" data-reveal className="max-w-4xl text-[clamp(2.4rem,6vw,5.75rem)] text-white"><SplitWords text={title} /></h2>
        {children && <div data-anim="rise" data-reveal className="mt-6 max-w-xl text-lg leading-8 text-white/80">{children}</div>}
        <div data-anim="rise" data-reveal className="mt-10 flex flex-wrap gap-3">{actions}</div>
      </Container>
    </section>
  );
}
