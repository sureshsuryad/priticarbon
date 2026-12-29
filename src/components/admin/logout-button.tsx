"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function LogoutButton({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Sign out"
      title="Sign out"
      className="rounded-md p-2 text-white/70 hover:bg-white/10 hover:text-white"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.push("/admin/login");
        router.refresh();
      }}
    >
      {children}
    </button>
  );
}
