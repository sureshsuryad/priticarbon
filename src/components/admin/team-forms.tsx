"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Field, Input } from "../ui/field";
import { useMutate } from "./use-mutate";

export function AddUserForm() {
  const [v, setV] = useState({ name: "", email: "", role: "staff", password: "" });
  const { mutate, pending, fieldErrors } = useMutate();
  return (
    <form
      className="grid gap-4 md:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await mutate("/api/admin/users", "POST", v, "Team member added")) setV({ name: "", email: "", role: "staff", password: "" });
      }}
    >
      <Field id="u-name" label="Name" required error={fieldErrors.name?.[0]}><Input id="u-name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></Field>
      <Field id="u-email" label="Email" required error={fieldErrors.email?.[0]}><Input id="u-email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></Field>
      <Field id="u-role" label="Role" required hint="Admins can manage the team, settings and delete articles.">
        <select id="u-role" className="block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm" value={v.role} onChange={(e) => setV({ ...v, role: e.target.value })}>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
      </Field>
      <Field id="u-password" label="Temporary password" required error={fieldErrors.password?.[0]} hint="At least 12 characters. Share it securely.">
        <Input id="u-password" type="password" autoComplete="new-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} />
      </Field>
      <div className="md:col-span-2"><Button type="submit" disabled={pending}>Add team member</Button></div>
    </form>
  );
}

export function UserActions({ id, role, active, isSelf }: { id: string; role: "admin" | "staff"; active: boolean; isSelf: boolean }) {
  const { mutate, pending } = useMutate();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="ghost" disabled={pending} onClick={() => mutate(`/api/admin/users/${id}`, "PATCH", { role: role === "admin" ? "staff" : "admin" }, "Role updated")}>
        Make {role === "admin" ? "staff" : "admin"}
      </Button>
      {!isSelf && (
        <Button size="sm" variant="ghost" disabled={pending} onClick={() => mutate(`/api/admin/users/${id}`, "PATCH", { active: !active }, active ? "Access removed" : "Access restored")}>
          {active ? "Deactivate" : "Reactivate"}
        </Button>
      )}
      <Button
        size="sm"
        variant="ghost"
        disabled={pending}
        onClick={() => {
          const password = prompt("New password (at least 12 characters):");
          if (password) mutate(`/api/admin/users/${id}`, "PATCH", { password }, "Password reset");
        }}
      >
        Reset password
      </Button>
    </div>
  );
}

export function SettingsForm({ notificationEmail }: { notificationEmail: string }) {
  const [email, setEmail] = useState(notificationEmail);
  const { mutate, pending, fieldErrors } = useMutate();
  return (
    <form className="max-w-md space-y-4" onSubmit={(e) => { e.preventDefault(); mutate("/api/admin/settings", "PUT", { notificationEmail: email }, "Settings saved"); }}>
      <Field id="notificationEmail" label="Send new-enquiry notifications to" error={fieldErrors.notificationEmail?.[0]} hint="Overrides the NOTIFICATION_EMAIL environment variable.">
        <Input id="notificationEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" disabled={pending}>Save settings</Button>
    </form>
  );
}
