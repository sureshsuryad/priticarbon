"use client";

import { useState } from "react";
import { PROJECT_STATUSES, PROJECT_STATUS_LABELS, PROJECT_STATUS_MEANINGS, type ProjectStatus } from "@/lib/constants";
import { Button } from "../ui/button";
import { Field, Input } from "../ui/field";
import { useMutate } from "./use-mutate";

type Quantities = {
  estimatedAnnualReductions: number | null;
  verifiedReductions: number | null;
  creditsIssued: number | null;
  creditsTransferred: number | null;
  creditsRetired: number | null;
};

const quantityFields: { key: keyof Quantities; label: string; hint: string }[] = [
  { key: "estimatedAnnualReductions", label: "Estimated annual reductions (tCO₂e)", hint: "An estimate only — never shown as credits." },
  { key: "verifiedReductions", label: "Independently verified reductions (tCO₂e)", hint: "From a verification report." },
  { key: "creditsIssued", label: "Credits formally issued", hint: "Only after issuance by the programme." },
  { key: "creditsTransferred", label: "Credits transferred", hint: "Per registry records." },
  { key: "creditsRetired", label: "Credits retired", hint: "Per registry records." },
];

export function ProjectForm({ id, status, registryProjectId, quantities }: { id: string; status: ProjectStatus; registryProjectId: string | null; quantities: Quantities }) {
  const [nextStatus, setNextStatus] = useState(status);
  const [note, setNote] = useState("");
  const [registryId, setRegistryId] = useState(registryProjectId ?? "");
  const [q, setQ] = useState(() => Object.fromEntries(Object.entries(quantities).map(([k, v]) => [k, v === null ? "" : String(v)])) as Record<keyof Quantities, string>);
  const { mutate, pending, fieldErrors } = useMutate();

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const toNum = (v: string) => (v.trim() === "" ? null : Number(v));
        mutate(`/api/admin/projects/${id}`, "PATCH", {
          status: nextStatus,
          statusNote: nextStatus !== status ? note : undefined,
          registryProjectId: registryId.trim() || null,
          ...Object.fromEntries(Object.entries(q).map(([k, v]) => [k, toNum(v)])),
        }, "Project updated");
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="status" label="Project status" required hint={PROJECT_STATUS_MEANINGS[nextStatus]}>
          <select id="status" className="block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm" value={nextStatus} onChange={(e) => setNextStatus(e.target.value as ProjectStatus)}>
            {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{PROJECT_STATUS_LABELS[s]}</option>)}
          </select>
        </Field>
        <Field id="registryProjectId" label="Registry project ID">
          <Input id="registryProjectId" value={registryId} onChange={(e) => setRegistryId(e.target.value)} />
        </Field>
        {nextStatus !== status && (
          <Field id="statusNote" label="Milestone note" className="md:col-span-2" hint="Evidence for the change, e.g. validation report reference.">
            <Input id="statusNote" value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
        )}
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Quantities — each stage recorded separately</legend>
        <div className="grid gap-5 md:grid-cols-2">
          {quantityFields.map((f) => (
            <Field key={f.key} id={f.key} label={f.label} hint={f.hint} error={fieldErrors[f.key]?.[0]}>
              <Input id={f.key} type="number" min={0} inputMode="numeric" value={q[f.key]} onChange={(e) => setQ({ ...q, [f.key]: e.target.value })} />
            </Field>
          ))}
        </div>
      </fieldset>
      <Button type="submit" disabled={pending}>Save project</Button>
    </form>
  );
}
