"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "../ui/button";
import { Container } from "./container";
import { Logo } from "./logo";
import { mainNav } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-offwhite/90 backdrop-blur supports-[backdrop-filter]:bg-offwhite/75">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-[0.9375rem] font-medium text-ink/85 hover:text-primary"
                >
                  {item.label}
                  {item.children && <ChevronDown aria-hidden className="size-4 text-muted transition group-hover:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full w-80 translate-y-1 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="rounded-xl border border-line bg-white p-2 shadow-xl">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block rounded-lg px-3 py-2.5 hover:bg-sage-soft">
                            <span className="block text-sm font-semibold text-primary">{child.label}</span>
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
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-primary lg:hidden"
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
          // Close the menu when a link is followed.
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-lg px-3 py-2.5 font-semibold text-primary hover:bg-sage-soft">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-2 ml-3 border-l border-line pl-3">
                      {item.children
                        .filter((c) => c.href !== item.href)
                        .map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-sage-soft">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" className="mt-4 w-full">Contact us</ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
