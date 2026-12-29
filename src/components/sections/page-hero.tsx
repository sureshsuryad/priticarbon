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
      <h1 className="mt-4 text-title">{title}</h1>
      {intro && <div className="mt-6 max-w-2xl text-lead text-muted">{intro}</div>}
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </>
  );
  if (!image) {
    return (
      <section className="bg-sage-soft">
        <Container className="pb-20 pt-8 lg:pb-24">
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
        <div className="relative -ml-edge -mt-16 mr-edge bg-white pr-2 pl-edge sm:pr-edge pt-5 sm:-mt-32 lg:-mt-44 lg:mr-[calc((100%+2rem)/3)] lg:pt-7">{words}</div>
      </Container>
    </section>
  );
}
