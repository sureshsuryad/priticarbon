"use client";

import { CheckCircle2, FileText, Loader2, Paperclip, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { site } from "@/lib/site";
import { ACCEPT_ATTRIBUTE, ACCEPTED_EXTENSIONS, MAX_FILES, MAX_FILE_BYTES, MAX_TOTAL_BYTES } from "@/lib/storage/files";
import { Button } from "../ui/button";

type ApiError = { error?: string; fieldErrors?: Record<string, string[]> };

/**
 * Submit handler shared by every enquiry form: sends JSON (or multipart when
 * files are attached), maps server-side field errors back onto the form.
 */
export function useEnquirySubmit<T extends FieldValues>(form: UseFormReturn<T, unknown, unknown>, endpoint: string) {
  const [reference, setReference] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // When the form opened. Very fast submissions are treated as automated.
  const opened = useRef(0);
  useEffect(() => {
    opened.current = performance.now();
  }, []);

  async function submit(input: object, files?: File[]) {
    setFormError(null);
    const values = { ...input, elapsedMs: Math.round(performance.now() - opened.current) };
    let res: Response;
    try {
      if (files) {
        const body = new FormData();
        body.set("data", JSON.stringify(values));
        files.forEach((f) => body.append("files", f));
        res = await fetch(endpoint, { method: "POST", body });
      } else {
        res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.");
      return;
    }
    const data = (await res.json().catch(() => ({}))) as ApiError & { reference?: string };
    if (res.ok && data.reference) {
      setReference(data.reference);
      document.getElementById("enquiry-form")?.scrollIntoView();
      return;
    }
    if (data.fieldErrors) {
      for (const [field, messages] of Object.entries(data.fieldErrors)) {
        if (field !== "_form") form.setError(field as Path<T>, { message: messages[0] });
      }
    }
    setFormError(data.error ?? "Something went wrong. Please try again.");
  }

  return { reference, formError, submit };
}

/** Moves to the first field with an error, in the order people see the fields. */
export const focusFirstError = () =>
  requestAnimationFrame(() => document.querySelector<HTMLElement>('#enquiry-form [aria-invalid="true"]')?.focus());

export function FormCard({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div id="enquiry-form" className="scroll-mt-24 rounded-card border border-primary/10 bg-white p-6 shadow-[0_30px_80px_-40px_rgb(13_36_24/0.35)] sm:p-12">
      <h2 className="text-row">{title}</h2>
      {intro && <div className="mt-3 leading-7 text-muted">{intro}</div>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-8 first:border-0 first:pt-0">
      <legend className="float-left mb-6 w-full font-display text-item font-medium text-primary">{title}</legend>
      <div className="clear-both grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function SuccessPanel({ reference, children }: { reference: string; children?: ReactNode }) {
  return (
    <div role="status" className="rounded-card border border-secondary/30 bg-sage-soft p-8 text-center">
      <CheckCircle2 aria-hidden className="mx-auto size-12 text-secondary" />
      <h3 className="mt-4 text-row">Thank you, we have received your enquiry</h3>
      <p className="mt-3 text-muted">
        Your reference is <strong className="font-mono text-primary">{reference}</strong>. Please quote it if you contact us.
      </p>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
        A member of our team will review your information and reply by email. If you don&apos;t see a confirmation email, check your spam folder or write to{" "}
        <a className="text-secondary underline" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      {children}
      <Link href="/knowledge" className="mt-6 inline-block text-sm font-semibold text-secondary hover:underline">
        Read our Knowledge Centre while you wait →
      </Link>
    </div>
  );
}

/** Consent checkbox, honeypot, error banner and submit button. */
export function FormFooter({
  form,
  formError,
  submitLabel,
  disclaimer,
}: {
  form: UseFormReturn<any, unknown, unknown>; // eslint-disable-line @typescript-eslint/no-explicit-any
  formError: string | null;
  submitLabel: string;
  disclaimer?: ReactNode;
}) {
  const { register, formState } = form;
  const consentError = formState.errors.consent?.message as string | undefined;
  return (
    <div className="space-y-6 border-t border-line pt-8">
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {disclaimer && <div className="border-l-2 border-secondary bg-offwhite px-4 py-3 text-sm leading-6 text-muted">{disclaimer}</div>}

      <div>
        <label className="flex items-start gap-3 text-sm leading-6">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 rounded border-line accent-secondary"
            aria-invalid={Boolean(consentError)}
            {...register("consent")}
          />
          <span>
            I agree that {site.name} may store and use the information I have provided to respond to this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="text-secondary underline" target="_blank">Privacy Policy</Link>.
            <span className="text-danger" aria-hidden> *</span>
          </span>
        </label>
        {consentError && <p role="alert" className="mt-1 pl-8 text-sm font-medium text-danger">{consentError}</p>}
      </div>

      {formError && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">{formError}</p>
      )}

      <Button type="submit" size="lg" disabled={formState.isSubmitting} className="w-full sm:w-auto">
        {formState.isSubmitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {formState.isSubmitting ? "Sending…" : submitLabel}
      </Button>
    </div>
  );
}

const formatBytes = (n: number) => (n < 1024 * 1024 ? `${Math.ceil(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);

/** Optional document uploader with client-side checks (re-checked on the server). */
export function FileUploader({ files, onChange }: { files: File[]; onChange: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function add(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    for (const f of Array.from(list)) {
      const ext = `.${f.name.split(".").pop()?.toLowerCase()}`;
      if (!ACCEPTED_EXTENSIONS.includes(ext)) return setError(`${f.name}: file type not allowed.`);
      if (f.size > MAX_FILE_BYTES) return setError(`${f.name} is larger than ${formatBytes(MAX_FILE_BYTES)}.`);
      next.push(f);
    }
    if (next.length > MAX_FILES) return setError(`You can attach up to ${MAX_FILES} files.`);
    if (next.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_BYTES)
      return setError(`Attachments must total ${formatBytes(MAX_TOTAL_BYTES)} or less. You can send larger files after we reply.`);
    setError(null);
    onChange(next);
  }

  return (
    <div className="sm:col-span-2">
      <p className="text-sm font-semibold text-ink">
        Supporting documents <span className="font-normal text-muted">(optional)</span>
      </p>
      <div
        className="mt-1.5 rounded-card border-2 border-dashed border-line bg-offwhite p-6 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <Paperclip aria-hidden className="mx-auto size-6 text-muted" />
        <p className="mt-2 text-sm text-muted">
          Drag files here or{" "}
          <button type="button" className="inline-flex min-h-11 items-center font-semibold text-secondary underline" onClick={() => input.current?.click()}>
            browse
          </button>
        </p>
        <p className="mt-1 text-sm text-muted">
          PDF, Word, Excel, CSV, KML, PNG or JPG · up to {MAX_FILES} files · {formatBytes(MAX_TOTAL_BYTES)} total
        </p>
        <input
          ref={input}
          type="file"
          multiple
          accept={ACCEPT_ATTRIBUTE}
          className="sr-only"
          aria-label="Upload supporting documents"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-danger">{error}</p>}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <FileText aria-hidden className="size-4 text-muted" />
              <span className="flex-1 truncate">{f.name}</span>
              <span className="text-xs text-muted">{formatBytes(f.size)}</span>
              <button type="button" aria-label={`Remove ${f.name}`} className="-my-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center text-muted hover:text-danger" onClick={() => onChange(files.filter((_, j) => j !== i))}>
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-sm leading-6 text-muted">Documents are stored privately and are only visible to the Priti Carbon team.</p>
    </div>
  );
}
