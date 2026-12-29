"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger, switchedOn } from "@/lib/gsap";

/** The running Lenis, so other effects can read how fast the page is scrolling. */
export const scroller: { current: Lenis | null } = { current: null };

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -88 }, autoRaf: false, respectReducedMotion: !switchedOn });
    scroller.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.current = null;
    };
  }, []);
  return null;
}
