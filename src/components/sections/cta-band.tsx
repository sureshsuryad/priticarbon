import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/content/photos";
import { Container } from "../layout/container";

/** Closing call to action: words over a full-width photo, or on a pale green band when there is no photo. */
export function CtaBand({ title, children, actions, image }: { title: string; children?: ReactNode; actions: ReactNode; image?: PhotoSource }) {
  if (!image) {
    return (
      <section className="bg-sage-soft">
        <Container className="grid gap-8 py-section lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <h2 className="max-w-3xl text-heading">{title}</h2>
            {children && <div className="mt-6 max-w-xl text-lead text-muted">{children}</div>}
          </div>
          <div className="flex flex-wrap gap-4">{actions}</div>
        </Container>
      </section>
    );
  }
  return (
    <section className="on-dark relative isolate overflow-hidden bg-primary text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo photo={image} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/55 lg:bg-gradient-to-r lg:from-primary/90 lg:via-primary/60 lg:to-transparent" />
      </div>
      <Container className="flex min-h-[34rem] flex-col justify-end pb-section pt-40 lg:min-h-[42rem]">
        <h2 className="max-w-3xl text-title text-white">{title}</h2>
        {children && <div className="mt-6 max-w-xl text-lead text-white/90">{children}</div>}
        <div data-carbon-rest className="mt-10 flex flex-wrap gap-4">{actions}</div>
      </Container>
    </section>
  );
}
