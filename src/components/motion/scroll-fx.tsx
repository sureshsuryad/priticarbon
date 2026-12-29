"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll animations for a page, driven by data attributes so server components
 * can opt in without JavaScript of their own. Each kind moves differently:
 *
 *   data-anim="lines"     heading words rise from a mask (split with <SplitWords>)
 *   data-anim="words"     a statement brightens word by word as you scroll (<SplitWords mask={false}>)
 *   data-anim="batch"     items rise together in a stagger as a row enters
 *   data-anim="rise"      a single block lifts in
 *   data-anim="rule"      a hairline draws from the left
 *   data-anim="clip"      an image is uncovered upwards, then settles
 *   data-anim="parallax"  the image inside drifts (data-speed, default 12)
 *   data-anim="progress"  a line fills as its section scrolls through
 *
 * Elements also carry data-reveal so they stay hidden until set up (see globals.css).
 * Nothing moves for visitors who ask for reduced motion.
 */
export function ScrollFx({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Wait until React has finished hydrating the page below this template, so
      // GSAP's inline styles never race hydration. Client navigations wait only a moment.
      let cancelled = false;
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120));
      const handle = ric(() => !cancelled && setup(), { timeout: 1200 });
      const setup = () => mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const enter = (el: Element, start = "top 86%") => ({ trigger: el, start, once: true });

        q('[data-anim="lines"]').forEach((el) => {
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(el.querySelectorAll("[data-w]"), { yPercent: 115, duration: 1.15, ease: "expo.out", stagger: 0.05, scrollTrigger: enter(el, "top 90%") });
        });

        q('[data-anim="words"]').forEach((el) => {
          gsap.set(el, { autoAlpha: 1 });
          gsap.fromTo(el.querySelectorAll("[data-w]"), { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true } });
        });

        const batch = q('[data-anim="batch"]');
        if (batch.length) {
          gsap.set(batch, { autoAlpha: 0, y: 46 });
          ScrollTrigger.batch(batch, {
            start: "top 90%",
            once: true,
            onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1, overwrite: true }),
          });
        }

        q('[data-anim="rise"]').forEach((el) => gsap.fromTo(el, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", scrollTrigger: enter(el) }));

        q('[data-anim="rule"]').forEach((el) =>
          gsap.fromTo(el, { scaleX: 0, autoAlpha: 1, transformOrigin: "left center" }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: enter(el, "top 92%") }),
        );

        q('[data-anim="clip"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: enter(el, "top 85%") });
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut" });
          const img = el.querySelector("img");
          if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1.1, duration: 2, ease: "power3.out" }, 0);
        });

        q('[data-anim="parallax"]').forEach((el) => {
          gsap.set(el, { autoAlpha: 1 });
          const speed = Number((el as HTMLElement).dataset.speed ?? 12);
          const img = el.querySelector("img") ?? el;
          gsap.fromTo(img, { yPercent: -speed }, { yPercent: speed, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        q('[data-anim="progress"]').forEach((el) => {
          const vertical = (el as HTMLElement).dataset.axis === "y";
          gsap.fromTo(
            el,
            { [vertical ? "scaleY" : "scaleX"]: 0, autoAlpha: 1, transformOrigin: vertical ? "top center" : "left center" },
            { [vertical ? "scaleY" : "scaleX"]: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 55%", scrub: 0.6 } },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
      return () => {
        cancelled = true;
        if (window.cancelIdleCallback && typeof handle === "number") window.cancelIdleCallback(handle);
        mm.revert();
      };
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
