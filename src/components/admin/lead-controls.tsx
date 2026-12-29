"use client";

import { useState } from "react";
import { LEAD_STATUSES, LEAD_STATUS_LABELS, type LeadStatus } from "@/lib/constants";
import { Button } from "../ui/button";
import { Textarea } from "../ui/field";
import { useMutate } from "./use-mutate";

const selectCls = "block w-full rounded-lg border border-line bg-white px-3 py-2 text-sm";

export function LeadControls({
  leadId,
  status,
  assignedToId,
  team,
}: {
  leadId: string;
  status: LeadStatus;
  assignedToId: string | null;
  team: { id: string; name: string }[];
}) {
  const [nextStatus, setNextStatus] = useState(status);
  const [assignee, setAssignee] = useState(assignedToId ?? "");
  const { mutate, pending } = useMutate();
  const dirty = nextStatus !== status || assignee !== (assignedToId ?? "");

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        mutate(`/api/admin/leads/${leadId}`, "PATCH", { status: nextStatus, assignedToId: assignee || null }, "Enquiry updated");
      }}
    >
      <label className="block text-sm">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Lead status</span>
        <select className={selectCls} value={nextStatus} onChange={(e) => setNextStatus(e.target.value as LeadStatus)}>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{LEAD_STATUS_LABELS[s]}</option>)}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Assigned to</span>
        <select className={selectCls} value={assignee} onChange={(e) => setAssignee(e.target.value)}>
          <option value="">Unassigned</option>
          {team.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
      </label>
      <Button type="submit" size="sm" disabled={!dirty || pending} className="w-full">Save changes</Button>
    </form>
  );
}

export function NoteForm({ leadId }: { leadId: string }) {
  const [body, setBody] = useState("");
  const { mutate, pending } = useMutate();
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await mutate(`/api/admin/leads/${leadId}/notes`, "POST", { body }, "Note added")) setBody("");
      }}
    >
      <label htmlFor="note" className="sr-only">Internal note</label>
      <Textarea id="note" rows={3} placeholder="Add an internal note — calls, emails, next steps…" value={body} onChange={(e) => setBody(e.target.value)} />
      <Button type="submit" size="sm" disabled={!body.trim() || pending}>Add note</Button>
    </form>
  );
}

export function DocumentReview({ id, value }: { id: string; value: "pending" | "reviewed" | "rejected" }) {
  const { mutate, pending } = useMutate();
  return (
    <select
      aria-label="Review status"
      disabled={pending}
      className="rounded-md border border-line bg-white px-2 py-1 text-xs"
      defaultValue={value}
      onChange={(e) => mutate(`/api/admin/documents/${id}`, "PATCH", { reviewStatus: e.target.value }, "Document review updated")}
    >
      <option value="pending">Pending review</option>
      <option value="reviewed">Reviewed</option>
      <option value="rejected">Rejected</option>
    </select>
  );
}
