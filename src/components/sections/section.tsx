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
        "py-16 sm:py-24",
        tone === "white" && "bg-white",
        tone === "sage" && "bg-sage-soft",
        tone === "dark" && "bg-primary text-white [&_h2]:text-white [&_h3]:text-white",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-secondary">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <div className="mt-4 text-lg leading-8 text-muted">{intro}</div>}
    </div>
  );
}
