"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "../ui/button";

/*
 * The two things that float over the page: the cookie notice (bottom left) and, on phones, the WhatsApp
 * button (bottom right). Both wait until the first screen has been scrolled away, so nothing covers it.
 */

const onScroll = (update: () => void) => {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
};
const pastFirstScreen = () => window.scrollY > window.innerHeight * 0.6;

export function Floating() {
  const show = useSyncExternalStore(onScroll, pastFirstScreen, () => false);
  if (!show) return null;
  return (
    <>
      <CookieNotice />
      {site.whatsapp && <WhatsAppButton />}
    </>
  );
}

const KEY = "cookie-notice";

function wasClosed() {
  try {
    return localStorage.getItem(KEY) === "closed";
  } catch {
    return closedHere; // Storage is blocked: remember it until the page is reloaded.
  }
}
let closedHere = false;

/**
 * Says what the site stores. There is no accept or reject choice because nothing optional is stored:
 * the only thing saved is that the visitor closed this notice. Listed on /cookie-policy.
 */
function CookieNotice() {
  const [closed, setClosed] = useState(wasClosed);
  if (closed) return null;

  const close = () => {
    closedHere = true;
    try {
      localStorage.setItem(KEY, "closed");
    } catch {}
    setClosed(true);
  };

  return (
    <section data-floating aria-label="Cookie notice" className="fixed bottom-3 left-3 z-30 flex max-w-[calc(100vw-5.75rem)] items-center gap-4 rounded-lg border border-primary/15 bg-white py-1.5 pl-4 pr-1.5 shadow-lg shadow-primary/15">
      <p className="text-sm leading-5 text-ink">
        No tracking cookies.{" "}
        <Link href="/cookie-policy" className="font-semibold text-secondary underline underline-offset-2">Cookie policy</Link>
      </p>
      <Button onClick={close} className="shrink-0">Got it</Button>
    </section>
  );
}

/** Phones only. Steps aside while an enquiry form is on screen, so it never covers a field or the send button. */
function WhatsAppButton() {
  const path = usePathname();
  const [formOnScreen, setFormOnScreen] = useState(false);
  useEffect(() => {
    const form = document.getElementById("enquiry-form");
    if (!form) return;
    const watch = new IntersectionObserver(([e]) => setFormOnScreen(e.isIntersecting));
    watch.observe(form);
    return () => {
      watch.disconnect();
      setFormOnScreen(false);
    };
  }, [path]);
  if (formOnScreen) return null;

  return (
    <a data-floating href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className="fixed bottom-3 right-3 z-30 inline-flex size-14 items-center justify-center rounded-full bg-secondary text-white shadow-lg shadow-primary/30 ring-2 ring-white lg:hidden">
      <MessageCircle aria-hidden className="size-6" />
    </a>
  );
}
