import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./preview.css";

export const metadata: Metadata = { title: "Hero preview", robots: { index: false, follow: false } };

/** Temporary pages for comparing hero styles. Delete this folder once a style is chosen. */
export default function PreviewLayout({ children }: LayoutProps<"/preview">) {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">{children}</main>
      <nav aria-label="Compare hero styles" className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 gap-1 whitespace-nowrap rounded-full bg-black/80 p-1 text-xs sm:text-sm text-white shadow-2xl backdrop-blur">
        <Link href="/" className="rounded-full px-4 py-2 hover:bg-white/15">Current</Link>
        <Link href="/preview/hero-a" className="rounded-full px-4 py-2 hover:bg-white/15">A · Field</Link>
        <Link href="/preview/hero-b" className="rounded-full px-4 py-2 hover:bg-white/15">B · Block print</Link>
      </nav>
    </>
  );
}
