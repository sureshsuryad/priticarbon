import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/content/photos";
import { Container } from "../layout/container";
import { Breadcrumbs } from "../ui/breadcrumbs";

/** Inner-page header: a white title panel over a full-width photo, or a pale green band when there is no photo. */
export function PageHero({
  title,
  intro,
  breadcrumbs,
  children,
  image,
}: {
  title: string;
  intro?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  image?: PhotoSource;
}) {
  const words = (
    <>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <h1 className="mt-6 text-[clamp(2.4rem,4.9vw,4.5rem)] sm:mt-8">{title}</h1>
      {intro && <div className="mt-5 max-w-2xl text-lg leading-8 text-muted">{intro}</div>}
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </>
  );
  if (!image) {
    return (
      <section className="bg-sage-soft">
        <Container className="pb-14 pt-9 sm:pb-20 sm:pt-11">
          <div className="max-w-5xl">{words}</div>
        </Container>
      </section>
    );
  }
  return (
    <section>
      <div className="relative h-64 sm:h-96 lg:h-[29rem]">
        <Photo photo={image} sizes="100vw" priority />
      </div>
      <Container>
        <div className="relative -ml-5 -mt-16 mr-5 max-w-4xl bg-white pl-5 pr-5 pt-7 sm:-ml-8 sm:-mt-32 sm:pl-8 sm:pr-12 lg:-mt-44 lg:pt-9">{words}</div>
      </Container>
    </section>
  );
}
