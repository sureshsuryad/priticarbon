import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/content/photos";
import { cn } from "@/lib/utils";
import { Container } from "../layout/container";
import { Breadcrumbs } from "../ui/breadcrumbs";

/** Inner-page header on paper. With a photo it splits in two; without one the title runs wide. */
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
  return (
    <section className={cn("border-b border-primary/15", image && "grid lg:min-h-[34rem] lg:grid-cols-[1.35fr_1fr]")}>
      <Container className={cn("pb-14 pt-9 sm:pb-20 sm:pt-11", image && "mx-0 flex flex-col lg:max-w-none lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14")}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <h1 className={cn("mt-12 max-w-5xl text-[clamp(2.4rem,5.2vw,4.75rem)]", image && "lg:mt-auto lg:pt-16")}>{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-lg leading-8 text-muted">{intro}</div>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
      {image && (
        <div className="relative min-h-64 sm:min-h-80">
          <Photo photo={image} sizes="(min-width: 64rem) 43vw, 100vw" priority />
        </div>
      )}
    </section>
  );
}
