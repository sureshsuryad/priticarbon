import Script from "next/script";
import { Floating } from "@/components/layout/floating";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/ui/json-ld";
import { websiteGraph } from "@/lib/structured-data";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <div className="site bg-white">
      <JsonLd data={websiteGraph()} />
      <SmoothScroll />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Floating />
      {/* Privacy-friendly, cookie-free analytics. Optional: set NEXT_PUBLIC_PLAUSIBLE_DOMAIN. */}
      {plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.tagged-events.js" strategy="afterInteractive" />}
    </div>
  );
}
