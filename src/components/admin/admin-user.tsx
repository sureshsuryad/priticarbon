import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "./logout-button";

export async function AdminUser() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="flex items-center gap-3 border-t border-white/10 px-3 pt-4">
      <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">
        {user.name.slice(0, 1).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white">{user.name}</p>
        <p className="truncate text-xs capitalize text-white/60">{user.role}</p>
      </div>
      <LogoutButton>
        <LogOut aria-hidden className="size-4" />
      </LogoutButton>
    </div>
  );
}
