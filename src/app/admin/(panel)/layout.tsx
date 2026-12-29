import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AdminNav, AdminNavFallback } from "@/components/admin/admin-nav";
import { AdminUser } from "@/components/admin/admin-user";
import { PanelSkeleton } from "@/components/admin/ui";

// Every page under this layout calls requireUser() itself: authorisation is
// enforced per page and per API route, not by this layout.
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-primary lg:grid lg:grid-cols-[15.5rem_1fr]">
      <aside className="bg-primary px-3 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
        <Link href="/admin" className="mb-6 flex items-center gap-2 px-3">
          <Image src="/icon.svg" alt="" width={28} height={28} unoptimized />
          <span className="font-display text-lg font-extrabold text-white">Priti Carbon</span>
          <span className="rounded bg-white/15 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase text-white/80">Admin</span>
        </Link>
        <nav aria-label="Admin" className="flex-1 overflow-y-auto">
          <Suspense fallback={<AdminNavFallback />}>
            <AdminNav />
          </Suspense>
        </nav>
        <Suspense>
          <AdminUser />
        </Suspense>
      </aside>
      <main id="main" className="min-h-dvh min-w-0 bg-offwhite px-5 py-8 sm:px-8">
        <Suspense fallback={<PanelSkeleton />}>{children}</Suspense>
      </main>
    </div>
  );
}
