import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-white p-8 text-center">
      <h1 className="text-title">We can&apos;t find that page</h1>
      <p className="max-w-md text-lead text-muted">The link may be old or mistyped. Start again from the homepage, or tell us what you were looking for.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" size="lg">Go to the homepage</ButtonLink>
        <ButtonLink href="/contact" variant="secondary" size="lg">Talk to our team</ButtonLink>
      </div>
    </main>
  );
}
