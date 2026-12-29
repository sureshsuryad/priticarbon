import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/split-words";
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

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-secondary [.on-dark_&]:text-accent-light", className)}>
      <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      {children}
    </p>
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
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={align === "center" ? "justify-center" : undefined}>{eyebrow}</Eyebrow>}
      <h2 data-anim="lines" data-reveal className="mt-5 text-[clamp(2.3rem,5.4vw,4.75rem)]"><SplitWords text={title} /></h2>
      {intro && (
        <div data-anim="rise" data-reveal className={cn("mt-6 max-w-2xl text-lg leading-8 text-muted [.on-dark_&]:text-white/75", align === "center" && "mx-auto")}>
          {intro}
        </div>
      )}
    </div>
  );
}
