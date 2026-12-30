import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Loaded on demand by useScrollMotion (scroll-motion.ts). Don't import it directly from a component.
gsap.registerPlugin(ScrollTrigger);

export { gsap };
export type Gsap = typeof gsap;
