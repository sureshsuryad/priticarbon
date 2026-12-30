"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** The running Lenis, so other effects can read how fast the page is scrolling. */
export const scroller: { current: Lenis | null } = { current: null };

/** Lenis smooth scrolling. Always on: the owner chose this, reduced motion included. */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -88 }, autoRaf: true, respectReducedMotion: false });
    scroller.current = lenis;
    return () => {
      lenis.destroy();
      scroller.current = null;
    };
  }, []);
  return null;
}
