"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DESKTOP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { scroller } from "./smooth-scroll";

type Globe = ReturnType<typeof import("./globe-scene").createGlobe>;

/** True only where the graphics card can draw 3D; slow software drawing does not count. */
function canDraw3D() {
  const gl = document.createElement("canvas").getContext("webgl", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}

/**
 * The slowly turning Earth. It covers the photo in its parent, so the photo is what phones and
 * browsers without 3D get. With reduced motion it stays still until the visitor presses play. It sits above the heading it is given. Loads as it comes near, and stops off screen.
 */
export function GlobeBackdrop({ headingId }: { headingId: string }) {
  const box = useRef<HTMLDivElement>(null);
  const globe = useRef<Globe | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [inView, setInView] = useState(false);
  const [ring, setRing] = useState<{ x: number; y: number; r: number } | null>(null); // set once, when the globe opens

  useEffect(() => {
    const el = box.current!;
    const allowed = window.matchMedia(DESKTOP);
    const motion = window.matchMedia(MOTION_OK);
    const obeyMotion = () => setPaused(!motion.matches); // reduced motion: a still globe until they press play
    let near = false;
    let loading = false;

    const stop = () => {
      globe.current?.destroy();
      globe.current = null;
      setReady(false);
      setRing(null);
    };
    const sync = async () => {
      if (!allowed.matches) return stop();
      if (!near || loading || globe.current || !canDraw3D()) return;
      loading = true;
      try {
        const { createGlobe } = await import("./globe-scene");
        if (el.isConnected && allowed.matches) {
          globe.current = createGlobe(el, document.getElementById(headingId)!, () => scroller.current?.velocity ?? 0);
          obeyMotion();
          setReady(true);
        }
      } catch {
        // The photo stays.
      }
      loading = false;
    };

    const nearby = new IntersectionObserver(([e]) => { near = e.isIntersecting; void sync(); }, { rootMargin: "100% 0px" });
    const visible = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    const seen = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    nearby.observe(el);
    visible.observe(el);
    seen.observe(el);
    allowed.addEventListener("change", sync);
    motion.addEventListener("change", obeyMotion);
    return () => {
      nearby.disconnect();
      visible.disconnect();
      seen.disconnect();
      allowed.removeEventListener("change", sync);
      motion.removeEventListener("change", obeyMotion);
      globe.current?.destroy();
      globe.current = null;
    };
  }, [headingId]);

  useEffect(() => {
    if (!ready) return;
    if (onScreen && !paused) globe.current?.play();
    else globe.current?.pause();
  }, [ready, onScreen, paused]);

  // The first time a good part of the globe is in view, a ring opens and the globe fades in behind it.
  useEffect(() => {
    if (ready && inView && globe.current) setRing((r) => r ?? globe.current!.outline());
  }, [ready, inView]);

  return (
    <>
      <div aria-hidden className={cn("absolute inset-0 -z-10 overflow-hidden bg-primary transition-opacity duration-500", !ready && "opacity-0")}>
        <div className={cn("absolute inset-0 bg-primary motion-safe:transition-opacity motion-safe:delay-500 motion-safe:duration-[1200ms]", !ring && "opacity-0")}>
          <div ref={box} className="absolute inset-0" />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-primary/20 via-50% to-primary to-75%" />
        <div className="absolute inset-y-0 right-0 z-10 w-1/6 bg-gradient-to-r from-transparent to-primary" />
        {ring && (
          <div
            className="ring-open absolute z-10 rounded-full border-[3px] border-accent-light"
            style={{ left: ring.x - ring.r, top: ring.y - ring.r, width: ring.r * 2, height: ring.r * 2 }}
          />
        )}
      </div>
      {ready && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play globe animation" : "Pause globe animation"}
          className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-white/80 ring-1 ring-inset ring-white/45 hover:bg-white/10 hover:text-white"
        >
          {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        </button>
      )}
    </>
  );
}
