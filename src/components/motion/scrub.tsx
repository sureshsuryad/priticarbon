"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION_OK, gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";

/*
 * The site's scroll effects. Everything is visible without them: they only move
 * transform and opacity, follow the scrollbar, and stay off for reduced motion.
 */

/** Hero photo: drifts slightly as the hero scrolls away. Desktop only. */
export function HeroDrift({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(DESKTOP_MOTION_OK, () => {
      gsap.to(ref.current, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top top", end: "bottom top", scrub: SCRUB } });
    });
  });
  return <div ref={ref} className={className}>{children}</div>;
}

/**
 * Services: photos marked data-photo fade over one another as the matching
 * data-panel scrolls up. The first photo is always there, so the frame is never empty.
 */
export function PhotoSwap({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(DESKTOP_MOTION_OK, () => {
        const photos = gsap.utils.toArray<HTMLElement>("[data-photo]", ref.current);
        gsap.utils.toArray<HTMLElement>("[data-panel]", ref.current).forEach((panel, i) => {
          if (i === 0) return;
          gsap.fromTo(photos[i], { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top 85%", end: "top 40%", scrub: SCRUB } });
        });
      });
    },
    { scope: ref },
  );
  return <div ref={ref} className={className}>{children}</div>;
}

/** Process line: draws from the first step to the last as its section passes. */
export function DrawLine({ axis = "x", className }: { axis?: "x" | "y"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const scale = axis === "x" ? "scaleX" : "scaleY";
      gsap.fromTo(ref.current, { [scale]: 0 }, { [scale]: 1, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top 90%", end: axis === "x" ? "top 35%" : "bottom 55%", scrub: SCRUB } });
    });
  });
  return <div ref={ref} className={className} style={{ transformOrigin: "left top" }} />;
}
