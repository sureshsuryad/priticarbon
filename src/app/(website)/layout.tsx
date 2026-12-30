import Script from "next/script";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <div className="site bg-white">
      <SmoothScroll />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CookieNotice />
      {/* Privacy-friendly, cookie-free analytics. Optional: set NEXT_PUBLIC_PLAUSIBLE_DOMAIN. */}
      {plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.tagged-events.js" strategy="afterInteractive" />}
    </div>
  );
}
