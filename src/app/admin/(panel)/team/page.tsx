import type { Metadata } from "next";
import { AddUserForm, UserActions } from "@/components/admin/team-forms";
import { AdminPageHeader, DataTable, Panel } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { listTeam } from "@/lib/admin-queries";
import { requireUser } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Team" };

export default async function TeamPage() {
  const user = await requireUser();
  const team = await listTeam();
  const isAdmin = user.role === "admin";
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Team and permissions" description={isAdmin ? "Add team members and control their access." : "Only administrators can change team members."} />
      <DataTable head={["Name", "Email", "Role", "Status", "Last sign-in", ...(isAdmin ? ["Actions"] : [])]}>
        {team.map((u) => (
          <tr key={u.id}>
            <td className="font-semibold">{u.name}{u.id === user.id && <span className="ml-1 text-xs text-muted">(you)</span>}</td>
            <td>{u.email}</td>
            <td><Badge tone={u.role === "admin" ? "purple" : "neutral"} className="capitalize">{u.role}</Badge></td>
            <td><Badge tone={u.active ? "green" : "red"}>{u.active ? "Active" : "Deactivated"}</Badge></td>
            <td className="text-muted">{formatDateTime(u.lastLoginAt)}</td>
            {isAdmin && <td><UserActions id={u.id} role={u.role} active={u.active} isSelf={u.id === user.id} /></td>}
          </tr>
        ))}
      </DataTable>
      {isAdmin && <Panel title="Add a team member"><AddUserForm /></Panel>}
    </div>
  );
}
