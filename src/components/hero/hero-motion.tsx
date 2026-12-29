"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Hero entrance: contour lines draw outwards, the headline rises line by line
 * from behind a mask, then copy and the starting-point list follow. On scroll
 * the artwork drifts and turns slowly (parallax). Nothing runs for visitors who
 * prefer reduced motion — the hero is simply shown.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(q("[data-draw]"), { strokeDashoffset: 1000, strokeDasharray: 1000 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", stagger: 0.055 }, 0)
          .fromTo(q("[data-line]"), { yPercent: 112, rotate: 1.5, autoAlpha: 1 }, { yPercent: 0, rotate: 0, duration: 1.35, stagger: 0.11 }, 0.1)
          .fromTo(q("[data-fade]"), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.09 }, 0.55)
          .fromTo(q("[data-rule]"), { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 1.3, stagger: 0.07, ease: "expo.inOut" }, 0.6)
          .fromTo(q("[data-row]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.07 }, 0.85);

        const trigger = { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(q("[data-hero-art]"), { yPercent: 14, rotate: 7, ease: "none", scrollTrigger: trigger });
        gsap.to(q("[data-hero-title]"), { y: -70, ease: "none", scrollTrigger: trigger });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
