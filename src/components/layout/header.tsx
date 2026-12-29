"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../ui/button";
import { Container } from "./container";
import { Logo } from "./logo";
import { mainNav } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Compact header once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The phone menu covers the page: stop the page behind it from scrolling, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-500",
        // backdrop-blur would trap the fixed phone menu inside the header, so the open menu gets a solid bar instead.
        open
          ? "border-primary/10 bg-offwhite"
          : scrolled
            ? "border-primary/10 bg-offwhite/90 shadow-[0_8px_30px_-12px_rgb(13_36_24/0.18)] backdrop-blur-md"
            : "border-transparent bg-offwhite",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Container className={cn("flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-expo", scrolled && !open ? "h-14 lg:h-16" : "h-16 lg:h-[4.5rem]")}>
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link href={item.href} className="inline-flex min-h-11 items-center gap-1 px-3 text-[0.9375rem] font-medium text-ink/85 hover:text-primary">
                  <span className="link-draw">{item.label}</span>
                  {item.children && <ChevronDown aria-hidden className="size-4 text-muted transition duration-300 group-hover:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full w-80 translate-y-2 pt-2 opacity-0 transition duration-300 ease-out-expo group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="border border-primary/10 bg-white p-2 shadow-2xl shadow-primary/10">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="group/item block px-3 py-2.5 transition-colors hover:bg-sage-soft">
                            <span className="flex items-center justify-between text-sm font-semibold text-primary">
                              {child.label}
                              <ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition group-hover/item:opacity-100" />
                            </span>
                            {child.description && <span className="block text-xs text-muted">{child.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact" size="sm">Contact us</ButtonLink>
        </div>
        <button
          className="-mr-2 inline-flex size-11 items-center justify-center text-primary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          data-lenis-prevent
          // Close the menu when a link is followed.
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          className="on-dark fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-primary text-white transition-opacity duration-300 starting:opacity-0 lg:hidden"
        >
          <Container className="flex min-h-full flex-col py-8">
            <ul>
              {mainNav.map((item, i) => (
                <li
                  key={item.href}
                  className="border-b border-white/15 transition duration-700 ease-out-expo starting:translate-y-6 starting:opacity-0"
                  style={{ transitionDelay: `${60 + i * 50}ms` }}
                >
                  <Link href={item.href} className="display flex min-h-14 items-center justify-between py-3 text-[2.4rem] text-white">
                    {item.label}
                    <ArrowUpRight aria-hidden className="size-6 text-accent-light" />
                  </Link>
                  {item.children && (
                    <ul className="-mt-1 flex flex-wrap gap-x-5 gap-y-1 pb-4">
                      {item.children
                        .filter((c) => c.href !== item.href)
                        .map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className="inline-flex min-h-11 items-center text-white/70 hover:text-white">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" size="lg" className="mt-auto w-full">Contact us</ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
