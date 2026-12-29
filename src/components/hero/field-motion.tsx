"use client";

import type { ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { Motion } from "./hero-motion-shared";

/** Style A: the image opens upwards like a curtain, words rise, the route bar lifts in; parallax on scroll. */
export function FieldMotion({ children }: { children: ReactNode }) {
  return (
    <Motion
      build={(q, root) => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(q("[data-media]"), { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" }, 0)
          .fromTo(q("[data-media-inner]"), { scale: 1.35 }, { scale: 1.12, duration: 2.6, ease: "power3.out" }, 0)
          .fromTo(q("[data-word]"), { yPercent: 105, autoAlpha: 1 }, { yPercent: 0, duration: 1.2, stagger: 0.07 }, 0.75)
          .fromTo(q("[data-fade]"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 1.2)
          .fromTo(q("[data-cell]"), { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" }, 1.25);
        const st = { trigger: root, start: "top top", end: "bottom top", scrub: 0.5 };
        gsap.to(q("[data-media-inner]"), { yPercent: 14, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-title]"), { y: -90, ease: "none", scrollTrigger: st });
      }}
    >
      {children}
    </Motion>
  );
}
