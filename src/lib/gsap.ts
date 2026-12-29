"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

/** True when a visitor with reduced motion has turned motion on with the site's own switch (motion-switch.tsx). */
export const switchedOn = typeof document !== "undefined" && document.documentElement.classList.contains("motion-on");

/** Matches visitors who have NOT asked their device for reduced motion, or who turned it on here. */
export const MOTION_OK = switchedOn ? "(min-width: 0px)" : "(prefers-reduced-motion: no-preference)";

/** Wide screens with motion allowed: the only place photos drift or crossfade on scroll. */
export const DESKTOP_MOTION_OK = `(min-width: 64rem) and ${MOTION_OK}`;

/** Soft catch-up, in seconds, for everything tied to the scrollbar. */
export const SCRUB = 0.8;

/** Wide screens, whatever the motion setting. */
export const DESKTOP = "(min-width: 64rem)";
