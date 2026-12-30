import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "This website uses no advertising or tracking cookies. See exactly what it stores on your device, why, and how to clear it.",
};

// Lists everything the site stores: src/components/layout/floating.tsx and src/lib/auth/sessions.ts. Update it if that changes.
export default function CookiePage() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        <strong>The short version:</strong> {site.name} does not use advertising or tracking cookies. The website stores one small note on your device, and only if you close the cookie notice.
      </p>
      <h2>What cookies are</h2>
      <p>A cookie is a small text file that a website saves in your browser. Websites can also save notes in your browser&apos;s local storage. Both let a website remember something between visits.</p>
      <h2>What this website stores</h2>
      <h3>For visitors</h3>
      <ul>
        <li><strong>Name:</strong> <code>cookie-notice</code>, kept in local storage.</li>
        <li><strong>Purpose:</strong> it remembers that you closed the cookie notice, so you don&apos;t see it on every page.</li>
        <li><strong>How long it lasts:</strong> until you clear your browser data. It holds no personal information and is never sent to us.</li>
      </ul>
      <h3>For our own team</h3>
      <ul>
        <li><strong>Name:</strong> <code>pc_session</code>, a cookie.</li>
        <li><strong>Purpose:</strong> it keeps a team member signed in to the private admin area. Visitors never receive it.</li>
        <li><strong>How long it lasts:</strong> up to 7 days, or until they sign out.</li>
      </ul>
      <h2>What we don&apos;t use</h2>
      <p>We set no advertising, social media or analytics cookies. Fonts and photos load from this website, so viewing a page doesn&apos;t contact an advertising network.</p>
      <h2>Why there is no accept or reject button</h2>
      <p>There is nothing optional to choose. If we ever want to add cookies that aren&apos;t essential, we will ask for your consent first and update this page.</p>
      <h2>How to clear it</h2>
      <p>You can delete cookies and local storage in your browser&apos;s privacy settings, or block them completely. This website will still work, but the notice will come back.</p>
      <h2>Other websites</h2>
      <p>Websites we link to may use their own cookies. Please check their policies.</p>
      <h2>Contact</h2>
      <p>Questions? Write to <a href={`mailto:${site.email}`}>{site.email}</a>. The <Link href="/privacy-policy">privacy policy</Link> explains how we handle the information you send us.</p>
    </LegalPage>
  );
}
