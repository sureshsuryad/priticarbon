"use client";

import { useEffect, type RefObject } from "react";
import type { Gsap } from "./gsap";

/** Soft catch-up, in seconds, for everything tied to the scrollbar. */
export const SCRUB = 0.8;

/** Wide screens: the only place photos drift or crossfade on scroll, and where the globe turns. */
export const DESKTOP = "(min-width: 64rem)";

/**
 * Runs a scroll effect on an element. GSAP is fetched after the page is ready, and only on pages that use it,
 * so it never holds up the first view. If it can't load, the page simply stays in its finished state.
 * `effect` must be defined outside the component. It may return a clean-up function.
 */
export function useScrollMotion<T extends HTMLElement>(ref: RefObject<T | null>, effect: (gsap: Gsap, el: T) => void | (() => void)) {
  useEffect(() => {
    const el = ref.current!;
    let context: { revert: () => void } | undefined;
    let left = false;
    import("./gsap").then(
      ({ gsap }) => {
        if (!left) context = gsap.context(() => effect(gsap, el), el);
      },
      () => {},
    );
    return () => {
      left = true;
      context?.revert();
    };
  }, [ref, effect]);
}
