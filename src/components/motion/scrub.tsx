"use client";

import { useRef, type ReactNode } from "react";
import type { Gsap } from "@/lib/gsap";
import { DESKTOP, SCRUB, useScrollMotion } from "@/lib/scroll-motion";

/*
 * The site's scroll effects. Everything is visible without them: they only move
 * transform and opacity, and follow the scrollbar.
 */

type Wrapper = { children: ReactNode; className?: string };

function drift(gsap: Gsap, el: HTMLElement) {
  gsap.matchMedia().add(DESKTOP, () => {
    gsap.to(el, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: SCRUB } });
  });
}

/** Hero photo: drifts slightly as the hero scrolls away. Desktop only. */
export function HeroDrift({ children, className }: Wrapper) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, drift);
  return <div ref={ref} className={className}>{children}</div>;
}

function swap(gsap: Gsap, el: HTMLElement) {
  gsap.matchMedia().add(DESKTOP, () => {
    const photos = gsap.utils.toArray<HTMLElement>("[data-photo]", el);
    gsap.utils.toArray<HTMLElement>("[data-panel]", el).forEach((panel, i) => {
      if (i === 0) return;
      gsap.fromTo(photos[i], { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top 60%", end: "top 40%", scrub: SCRUB } });
    });
  });
}

/**
 * Services: photos marked data-photo fade over one another as the matching
 * data-panel scrolls up. The first photo is always there, so the frame is never empty.
 */
export function PhotoSwap({ children, className }: Wrapper) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, swap);
  return <div ref={ref} className={className}>{children}</div>;
}

function drawDown(gsap: Gsap, el: HTMLElement) {
  gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 62%", end: "bottom 62%", scrub: SCRUB } });
}

/** Process line: draws from the first step to the last as its section passes. */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollMotion(ref, drawDown);
  return <div ref={ref} className={className} style={{ transformOrigin: "left top" }} />;
}
