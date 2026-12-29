import type { ReactNode } from "react";
import { Container } from "../layout/container";

export function CtaBand({ title, children, actions }: { title: string; children?: ReactNode; actions: ReactNode }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 sm:px-12 sm:py-16">
          <svg aria-hidden className="absolute -right-24 -top-24 size-96 text-white/[0.05]" viewBox="0 0 200 200" fill="currentColor">
            <circle cx="100" cy="100" r="100" />
          </svg>
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            {children && <div className="mt-4 text-lg leading-8 text-white/80">{children}</div>}
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
