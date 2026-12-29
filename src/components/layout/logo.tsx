import Image from "next/image";
import Link from "next/link";

// The logo lives in /public/images/logo.svg. Replace that file with the
// official PritiCarbon logo (keep roughly a 176×36 aspect ratio, or update below).
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 shrink-0 items-center" aria-label="PritiCarbon home">
      <Image src="/images/logo.svg" alt="PritiCarbon" width={176} height={36} priority unoptimized />
    </Link>
  );
}
