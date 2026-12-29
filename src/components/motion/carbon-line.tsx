"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SCRUB, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/*
 * One tonne of carbon: a dot on the hero hills, a broken line beside the first sections, a solid line
 * past the services, then down the six credit stages to a circle at "Retired". A second dot rests beside
 * the closing buttons. Decoration only: it stays in the margins, takes no space and never hides content.
 * Phones and tablets show only the line in the credit stages. Reduced motion shows it finished and still.
 */

const HEAD = 0.62; // how far down the window the dot travels
const DASHES =
  "repeating-linear-gradient(to bottom, var(--color-secondary) 0 46px, transparent 46px 60px, var(--color-secondary) 60px 69px, transparent 69px 95px, var(--color-secondary) 95px 165px, transparent 165px 183px, var(--color-secondary) 183px 199px, transparent 199px 233px)";

/** Where an element sits on the whole page. */
function place(selector: string) {
  const r = document.querySelector(selector)!.getBoundingClientRect();
  return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY, middle: r.top + scrollY + r.height / 2 };
}

function draw(root: HTMLElement, moving: boolean) {
  const part = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const [dot, dark, dashes, dashesInner, side, turn, down, ring, circle, rest] = [
    "dot", "dot-dark", "dashes", "dashes-inner", "side", "turn", "down", "ring", "circle", "rest",
  ].map(part);

  const view = window.innerHeight;
  const width = document.documentElement.clientWidth;
  const end = document.documentElement.scrollHeight - view;
  const wide = window.matchMedia("(min-width: 64rem)").matches;
  /** The scroll position at which page height `y` is `f` of the way down the window. */
  const at = (y: number, f = HEAD) => gsap.utils.clamp(0, end, y - f * view);

  const stages = place("[data-carbon=stages]");
  const word = place("[data-carbon=retired]");
  const radius = wide ? 16 : 6;
  const x = wide ? stages.left + 32 : word.left / 2 - 1; // the gap to the left of the words
  const ringTop = word.middle - radius;

  gsap.set(ring, { x: x - radius, y: ringTop, width: radius * 2, height: radius * 2 });
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: moving ? { start: 0, end, scrub: SCRUB } : undefined, paused: !moving });
  tl.set({}, {}, end); // one second of the timeline is one pixel of scrolling

  let start: number; // when the line starts down the stages
  let top: number;

  if (wide) {
    const why = place("[data-carbon=why]");
    const services = place("[data-panel]"); // the top of the services photo
    const india = place("[data-carbon=india]");
    const hero = why.top;
    const margin = (place("[data-who]").right + width) / 2;
    const y0 = why.top + 48;
    const [a0, a1, a2] = [at(y0), at(services.top), at(india.top)];
    start = a2 + 0.22 * view;
    top = india.top;

    gsap.set(dot, { x: width * 0.87, y: hero * 0.44 });
    gsap.set(dashes, { x: margin - 1.5, y: y0, height: services.top - y0 });
    gsap.set(side, { x: margin - 2, y: services.top, height: india.top - services.top });
    gsap.set(turn, { x, y: india.top - 2, width: margin - x + 2 });
    if (moving) {
      tl.to(dot, { x: margin, y: y0, duration: a0, ease: "sine.inOut" }, 0)
        .to(dark, { opacity: 1, duration: a0 * 0.25 }, a0 * 0.7)
        .to(dot, { y: services.top, duration: a1 - a0 }, a0)
        .to(dark, { opacity: 0, duration: 60 }, a1 - 30)
        .to(dot, { y: india.top, duration: a2 - a1 }, a1)
        .to(dot, { x, duration: start - a2 }, a2);
    }
    // The dashes stay put while the window over them opens.
    tl.fromTo(dashes, { yPercent: -100 }, { yPercent: 0, duration: a1 - a0 }, a0)
      .fromTo(dashesInner, { yPercent: 100 }, { yPercent: 0, duration: a1 - a0 }, a0)
      .fromTo(side, { scaleY: 0 }, { scaleY: 1, duration: a2 - a1 }, a1)
      .fromTo(turn, { scaleX: 0 }, { scaleX: 1, duration: start - a2 }, a2);

    // The dot comes back at the end and settles beside the buttons.
    const cta = place("[data-carbon-rest]");
    const buttons = place("[data-carbon-rest] > :last-child");
    const from = cta.top - 0.3 * view;
    const b0 = Math.min(at(from, 0.75), end - 0.35 * view);
    const b1 = Math.min(at(cta.middle, 0.7), end - 20);
    gsap.set(rest, { x: margin, y: from });
    tl.fromTo(rest, { scale: 0 }, { scale: 1, duration: 80 }, b0)
      .to(rest, { y: buttons.middle, duration: b1 - b0, ease: "power2.out" }, b0)
      .to(rest, { x: buttons.right + 40, duration: b1 - b0, ease: "power3.in" }, b0);
  } else {
    top = place("[data-carbon=stages] li").top;
    start = at(top);
  }

  const close = Math.min(Math.max(at(ringTop), start + 0.3 * view), end - 0.15 * view);
  gsap.set(down, { x: x - 2, y: top, height: ringTop - top });
  tl.fromTo(down, { scaleY: 0 }, { scaleY: 1, duration: close - start }, start);
  if (wide && moving) tl.to(dot, { y: ringTop, duration: close - start }, start).to(dot, { scale: 0, duration: 50 }, close);
  tl.fromTo(circle, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.12 * view }, close);

  if (!moving) tl.progress(1);
  gsap.set(root, { autoAlpha: 1 });
}

export function CarbonLine() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = ref.current!;
    const motion = window.matchMedia(MOTION_OK);
    let drawn: gsap.Context | undefined;
    let size = "";
    const build = () => {
      drawn?.revert();
      drawn = gsap.context(() => draw(root, motion.matches), root);
    };
    // Measure again when the page changes size, for example once the fonts arrive.
    const watch = new ResizeObserver(() => {
      const now = `${document.documentElement.clientWidth} ${document.body.offsetHeight}`;
      if (now === size) return;
      size = now;
      build();
    });
    watch.observe(document.body);
    motion.addEventListener("change", build);
    return () => {
      watch.disconnect();
      motion.removeEventListener("change", build);
      drawn?.revert();
    };
  });

  return (
    <div ref={ref} aria-hidden data-carbon-line className="pointer-events-none invisible absolute left-0 top-0 z-10 size-0">
      <div data-part="dashes" className="absolute w-[3px] overflow-hidden max-lg:hidden">
        <div data-part="dashes-inner" className="absolute inset-0" style={{ backgroundImage: DASHES }} />
      </div>
      <div data-part="side" className="absolute w-1 origin-top bg-accent-light max-lg:hidden" />
      <div data-part="turn" className="absolute h-1 origin-right bg-accent-light max-lg:hidden" />
      <div data-part="down" className="absolute w-1 origin-top bg-accent-light" />
      <svg data-part="ring" viewBox="0 0 36 36" className="absolute -rotate-90 overflow-visible">
        <circle data-part="circle" cx="18" cy="18" r="18" pathLength="1" strokeDasharray="1 1.1" fill="none" stroke="var(--color-accent-light)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      <Dot part="dot" className="carbon-pop" />
      <Dot part="rest" />
    </div>
  );
}

function Dot({ part, className }: { part: string; className?: string }) {
  return (
    <div data-part={part} className="absolute max-lg:hidden">
      <div className={cn("absolute -left-[1.125rem] -top-[1.125rem] size-9", className)}>
        <span className="absolute inset-0 rounded-full bg-accent-light/35" />
        <span className="absolute inset-[0.6875rem] rounded-full bg-accent-light" />
        {part === "dot" && <span data-part="dot-dark" className="absolute inset-[0.6875rem] rounded-full bg-secondary opacity-0" />}
      </div>
    </div>
  );
}
