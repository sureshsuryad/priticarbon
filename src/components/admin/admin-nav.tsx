"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  FileText,
  FolderKanban,
  Handshake,
  Inbox,
  LayoutDashboard,
  Settings,
  ShoppingCart,
  Sprout,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/enquiries", label: "All enquiries", icon: Inbox, exact: true },
  { href: "/admin/enquiries?type=buyer", label: "Buyer enquiries", icon: ShoppingCart },
  { href: "/admin/enquiries?type=supplier", label: "Supplier enquiries", icon: Handshake },
  { href: "/admin/enquiries?type=project", label: "Project enquiries", icon: Sprout },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/articles", label: "Articles", icon: FileText },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/activity", label: "Activity log", icon: Activity },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function NavList({ isActive }: { isActive: (href: string, exact?: boolean) => boolean }) {
  return (
    <ul className="space-y-0.5">
      {adminLinks.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white",
              isActive(l.href, l.exact) && "bg-white/10 text-white",
            )}
          >
            <l.icon aria-hidden className="size-4" />
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Highlights the current section. Uses the URL, so it is rendered inside <Suspense>. */
export function AdminNav() {
  const pathname = usePathname();
  const isActive = (href: string, exact?: boolean) => {
    const path = href.split("?")[0]!;
    if (href.includes("?")) return false; // filtered views share a path with "All enquiries"
    return exact ? pathname === path : pathname.startsWith(path);
  };
  return <NavList isActive={isActive} />;
}

export function AdminNavFallback() {
  return <NavList isActive={() => false} />;
}
