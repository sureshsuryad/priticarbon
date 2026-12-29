"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Build = (q: (s: string) => Element[], root: HTMLDivElement) => void;

/** Runs a hero's GSAP set-up only when the visitor allows motion; reverts on unmount. */
export function Motion({ build, children }: { build: Build; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => build(gsap.utils.selector(ref) as (s: string) => Element[], ref.current!));
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
