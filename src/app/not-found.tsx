import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <Link href="/" className="font-semibold text-secondary underline">Go to the PritiCarbon homepage</Link>
    </main>
  );
}
