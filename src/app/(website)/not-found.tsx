import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-section text-center">
      <p className="font-display text-item font-medium text-secondary">404</p>
      <h1 className="mt-4 text-title">Page not found</h1>
      <p className="mt-6 text-lead text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-4">
        <ButtonLink href="/">Go to homepage</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Talk to our team</ButtonLink>
      </div>
    </Container>
  );
}
