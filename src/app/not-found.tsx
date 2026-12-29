import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-white p-8 text-center">
      <h1 className="text-title !font-medium">Page not found</h1>
      <ButtonLink href="/" size="lg">Go to the Priti Carbon homepage</ButtonLink>
    </main>
  );
}
