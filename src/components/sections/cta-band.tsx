import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/content/photos";
import { Container } from "../layout/container";

/** Closing call to action: a forest panel, with a photo on the other half when one is given. */
export function CtaBand({ title, children, actions, image }: { title: string; children?: ReactNode; actions: ReactNode; image?: PhotoSource }) {
  const body = (
    <>
      <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] text-white">{title}</h2>
      {children && <div className="mt-6 max-w-xl text-lg leading-8 text-white/80">{children}</div>}
      <div className="mt-10 flex flex-wrap gap-3">{actions}</div>
    </>
  );
  if (!image) {
    return (
      <section className="on-dark bg-primary text-white">
        <Container className="py-20 sm:py-24">{body}</Container>
      </section>
    );
  }
  return (
    <section className="on-dark grid bg-primary text-white lg:grid-cols-2">
      <div className="px-5 py-20 sm:px-8 sm:py-28 lg:py-36 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">{body}</div>
      <div className="relative min-h-72 max-lg:order-first sm:min-h-96">
        <Photo photo={image} sizes="(min-width: 64rem) 50vw, 100vw" />
      </div>
    </section>
  );
}
