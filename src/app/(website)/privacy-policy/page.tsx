import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Priti Carbon collects when you use this website or send an enquiry, why we need it, how long we keep it, and your rights.",
};

// DRAFT. Written from what the code really does: src/lib/intake.ts, leads.ts and email/. Update it when they change.
// Have a lawyer review it against Indian data protection law (the Digital Personal Data Protection Act, 2023 and
// its rules) before launch. The blanks are filled in one place: src/lib/site.ts.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy explains what {site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;) collects through this website, why we need it, and what you can ask us to do with it.
      </p>
      <h2>What you give us</h2>
      <p>You can read this website without telling us who you are. We collect personal information when you send an enquiry:</p>
      <ul>
        <li><strong>Contact details:</strong> your name, email address, organisation and, if you add it, your phone number.</li>
        <li><strong>Your enquiry:</strong> what you write about your requirements, projects or credits.</li>
        <li><strong>Documents:</strong> any files you attach to a project or supplier submission.</li>
      </ul>
      <p>Please leave out sensitive information we don&apos;t need, such as identity documents, bank details or passwords.</p>
      {site.whatsapp && (
        <p>
          If you tap a WhatsApp button, WhatsApp opens on your device. Nothing is sent until you send the message, and what you write there is also covered by WhatsApp&apos;s own privacy policy.
        </p>
      )}
      <h2>What we record automatically</h2>
      <p>When you send an enquiry, we also record:</p>
      <ul>
        <li>the date and time, and that you gave your consent</li>
        <li>your browser type and the page you sent the enquiry from</li>
        <li>a scrambled, one-way version of your IP address, which lets us limit spam without keeping the address itself.</li>
      </ul>
      <p>Our hosting provider keeps technical logs to run and protect the website. We don&apos;t use advertising trackers. The <Link href="/cookie-policy">cookie policy</Link> lists what is stored on your device.</p>
      <h2>How we use it</h2>
      <ul>
        <li>To review your enquiry, reply to it and follow up.</li>
        <li>To see whether it fits a related opportunity, such as a buyer requirement and potential supply.</li>
        <li>To email you a confirmation with your reference number.</li>
        <li>To protect the website against spam and misuse.</li>
      </ul>
      <p>We don&apos;t use your information for automated decisions about you, and we don&apos;t add you to a mailing list because you sent an enquiry.</p>
      <h2>Your consent</h2>
      <p>
        We rely on the consent you give when you submit a form. You can withdraw it at any time by writing to us. We will then stop using your information, unless the law requires us to keep it. Anything we did before you withdrew consent stays lawful.
      </p>
      <h2>Who we share it with</h2>
      <p>
        We do not sell personal information. We do not share your submission with buyers, suppliers or other third parties without your permission. We use service providers to host the website, store data and documents, and send email. They process information for us, and some may do so outside India. {site.legal.providers}
      </p>
      <p>We may also share information when the law requires it.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry information for {site.legal.retention} after our last contact with you, unless a longer period is required by law, and then delete it.</p>
      <h2>How we protect it</h2>
      <p>
        The website uses an encrypted connection. Submissions are stored in access-controlled systems, and uploaded documents are kept in private storage that only authorised members of our team can open. No system is completely secure, so tell us straight away if you think something is wrong.
      </p>
      <h2>Your rights</h2>
      <p>Indian data protection law, including the Digital Personal Data Protection Act, 2023 as it comes into force, gives you rights over your personal information. You can ask us to:</p>
      <ul>
        <li>tell you what we hold about you and how we use it</li>
        <li>correct, complete or update it</li>
        <li>erase it</li>
        <li>record a person who can act for you if you die or cannot act yourself.</li>
      </ul>
      <p>
        Write to <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to check who you are first. If you have a complaint, please raise it with us. {site.legal.grievance} If we don&apos;t resolve it, you may be able to complain to the Data Protection Board of India.
      </p>
      <h2>Children</h2>
      <p>This website is for businesses and adults. We don&apos;t knowingly collect information from anyone under 18. If you think a child has sent us their details, tell us and we will delete them.</p>
      <h2>Links to other websites</h2>
      <p>We link to official sources and other websites. Their own privacy policies apply once you leave ours.</p>
      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will publish the new version here and update the date at the top.</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.address}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
