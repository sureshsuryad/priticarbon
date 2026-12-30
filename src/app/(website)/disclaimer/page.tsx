import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/legal-page";
import { photoCredits } from "@/content/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "What the carbon market information on this website is for, what it is not, and what Priti Carbon does not promise.",
};

// DRAFT. Have this reviewed by a qualified lawyer before launch.
export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <p>Please read this before you rely on anything on this website.</p>
      <h2>General information</h2>
      <p>
        We write about carbon markets in plain language to help you understand them. The information is general. It does not take your situation into account, and it is not legal, financial, tax or investment advice.
      </p>
      <h2>Rules change</h2>
      <p>
        Carbon market rules, methodologies and procedures are updated often. We link to official sources where we can. Check them, and take professional advice, before you make a decision.
      </p>
      <h2>What we are not</h2>
      <p>{site.name} is not a carbon-credit exchange, registry or validation/verification body. We do not issue, hold or trade carbon credits, and nothing on this website is an offer to buy or sell them.</p>
      <h2>No promised results</h2>
      <ul>
        <li>We do not promise that a project will be eligible, validated, registered or verified, or that credits will be issued.</li>
        <li>We do not promise a price, a buyer, a seller or a return.</li>
        <li>An estimate of future reductions is not a verified result or an issued credit. The relevant programme and independent bodies make those decisions.</li>
      </ul>
      <h2>Other websites and names</h2>
      <p>We mention standards, registries and public bodies to explain how the market works. That does not mean they endorse {site.name} or work with us. We are not responsible for the content of websites we link to.</p>
      <h2 id="photographs">Photographs</h2>
      <p>Photographs are illustrative. They do not show {site.name} projects, clients or staff. Most come from Unsplash. These come from Flickr, cropped, under the <a href="https://creativecommons.org/licenses/by/2.0/" rel="noopener noreferrer" target="_blank">Creative Commons Attribution 2.0 licence</a>:</p>
      <ul>
        {photoCredits.map((p) => (
          <li key={p.page}><a href={p.page} rel="noopener noreferrer" target="_blank">{p.title}</a> by {p.by}</li>
        ))}
      </ul>
      <h2>Questions</h2>
      <p>If something looks wrong or out of date, write to <a href={`mailto:${site.email}`}>{site.email}</a>. The <Link href="/terms">terms and conditions</Link> also apply to this website.</p>
    </LegalPage>
  );
}
