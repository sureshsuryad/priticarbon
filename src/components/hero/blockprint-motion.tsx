"use client";

import type { ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { Motion } from "./hero-motion-shared";

/** Style B: pattern tiles are "stamped" on in random order, the headline presses in word by word; columns drift on scroll. */
export function BlockPrintMotion({ children }: { children: ReactNode }) {
  return (
    <Motion
      build={(q, root) => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.fromTo(q("[data-panel]"), { scaleY: 0, autoAlpha: 1 }, { scaleY: 1, duration: 1, ease: "expo.inOut", transformOrigin: "top" }, 0)
          .fromTo(q("[data-tile]"), { scale: 1.35, rotate: -8, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.45, ease: "back.out(2.2)", stagger: { each: 0.035, from: "random" } }, 0.45)
          .fromTo(q("[data-word]"), { scale: 1.18, y: 12, autoAlpha: 0 }, { scale: 1, y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09, transformOrigin: "left bottom" }, 0.55)
          .fromTo(q("[data-seal]"), { scale: 0, rotate: -120, autoAlpha: 1 }, { scale: 1, rotate: 0, duration: 1.1, ease: "back.out(1.6)" }, 1.1)
          .fromTo(q("[data-fade]"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 1.1)
          .fromTo(q("[data-cell]"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07 }, 1.3);
        const st = { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 };
        q("[data-col]").forEach((col, i) => gsap.to(col, { yPercent: i % 2 ? -10 : 6, ease: "none", scrollTrigger: st }));
        gsap.to(q("[data-seal-spin]"), { rotate: 140, ease: "none", scrollTrigger: st });
      }}
    >
      {children}
    </Motion>
  );
}
