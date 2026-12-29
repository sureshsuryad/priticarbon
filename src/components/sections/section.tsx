import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "../layout/container";

export function Section({
  children,
  tone = "default",
  className,
  id,
}: {
  children: ReactNode;
  tone?: "default" | "white" | "sage" | "dark";
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-28 lg:py-32",
        tone === "white" && "bg-white",
        tone === "sage" && "bg-sage-soft",
        tone === "dark" && "on-dark grain relative isolate bg-primary text-white [&_h2]:text-white [&_h3]:text-white",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
  align = "left",
  className,
}: {
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      <h2 className="text-[clamp(2.1rem,4.4vw,3.75rem)]">{title}</h2>
      {intro && (
        <div className={cn("mt-6 max-w-2xl text-lg leading-8 text-muted [.on-dark_&]:text-white/75", align === "center" && "mx-auto")}>
          {intro}
        </div>
      )}
    </div>
  );
}
