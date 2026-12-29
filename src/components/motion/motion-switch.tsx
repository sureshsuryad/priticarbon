"use client";

import { Pause, Play } from "lucide-react";
import { useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

function watch(changed: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}

/**
 * Shown only when the visitor's device asks for reduced motion. The site stays still for them until they
 * choose otherwise here; the choice is remembered on this device. The page reloads so every effect starts cleanly.
 */
export function MotionSwitch() {
  const state = useSyncExternalStore(
    watch,
    () => (!window.matchMedia(REDUCED).matches ? "hidden" : document.documentElement.classList.contains("motion-on") ? "on" : "off"),
    () => "hidden",
  );
  if (state === "hidden") return null;

  const choose = () => {
    try {
      if (state === "on") localStorage.removeItem("motion");
      else localStorage.setItem("motion", "on");
    } catch {
      return; // Storage is blocked: the page stays still.
    }
    location.reload();
  };

  return (
    <button
      type="button"
      onClick={choose}
      aria-label={state === "on" ? "Turn off motion" : undefined}
      className="fixed bottom-4 left-4 z-30 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-primary px-3.5 text-sm font-medium text-white shadow-lg ring-1 ring-white/30 hover:bg-primary-hover"
    >
      {state === "on" ? <Pause aria-hidden className="size-4" /> : <><Play aria-hidden className="size-4" /> Turn on smooth motion</>}
    </button>
  );
}
