"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Button } from "../ui/button";

const KEY = "cookie-notice";

function wasClosed() {
  try {
    return localStorage.getItem(KEY) === "closed";
  } catch {
    return false; // Storage is blocked: show the notice, and let it close for this page.
  }
}

/**
 * Says what the site stores. There is no accept or reject choice because nothing optional is stored:
 * the only thing saved is that the visitor closed this notice. Listed on /cookie-policy.
 */
export function CookieNotice() {
  const saved = useSyncExternalStore(() => () => {}, wasClosed, () => true);
  const [closed, setClosed] = useState(false);
  if (saved || closed) return null;

  const close = () => {
    try {
      localStorage.setItem(KEY, "closed");
    } catch {}
    setClosed(true);
  };

  return (
    <section data-cookie-notice aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-6 border-t border-primary/15 bg-white px-5 py-1.5 sm:justify-center">
      <p className="text-sm leading-6 text-ink">
        We use no advertising or tracking cookies.{" "}
        <Link href="/cookie-policy" className="font-semibold text-secondary underline underline-offset-2">Cookie policy</Link>
      </p>
      <Button onClick={close} className="shrink-0">Got it</Button>
    </section>
  );
}
