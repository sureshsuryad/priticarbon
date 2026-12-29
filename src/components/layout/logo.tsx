import Image from "next/image";
import Link from "next/link";

// The official logo, redrawn as a vector in /public/images/logo.svg. The leaf alone is the tab icon (src/app/icon.svg).
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 shrink-0 items-center" aria-label="Priti Carbon home">
      <Image src="/images/logo.svg" alt="Priti Carbon" width={176} height={24} className="h-auto w-44 xl:w-50" priority unoptimized />
    </Link>
  );
}
