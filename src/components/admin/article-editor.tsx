"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "../ui/button";
import { Field, Input, Textarea } from "../ui/field";
import { useMutate } from "./use-mutate";

export type ArticleDraft = {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  category: string;
  isRegulatory: boolean;
  sources: { title: string; url: string }[];
  lastReviewedAt: string | null;
  status: "draft" | "published";
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);

export function ArticleEditor({ initial, canDelete }: { initial: ArticleDraft; canDelete: boolean }) {
  const [a, setA] = useState(initial);
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const { mutate, pending, fieldErrors } = useMutate();
  const router = useRouter();
  const set = <K extends keyof ArticleDraft>(k: K, v: ArticleDraft[K]) => setA((x) => ({ ...x, [k]: v }));
  const fe = (k: string) => fieldErrors[k]?.[0];

  async function save(status: "draft" | "published") {
    const body = { ...a, status, sources: a.sources.filter((s) => s.title || s.url), lastReviewedAt: a.lastReviewedAt || null };
    delete (body as { id?: string }).id;
    const label = status === "published" ? "Article published" : "Draft saved";
    if (a.id) {
      if (await mutate(`/api/admin/articles/${a.id}`, "PATCH", body, label)) set("status", status);
    } else {
      const res = await mutate("/api/admin/articles", "POST", body, label);
      if (res?.id) router.push(`/admin/articles/${res.id}`);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
      <div className="space-y-5 rounded-xl border border-line bg-white p-6">
        <Field id="title" label="Title" required error={fe("title")}>
          <Input id="title" value={a.title} onChange={(e) => { set("title", e.target.value); if (!slugTouched) set("slug", slugify(e.target.value)); }} />
        </Field>
        <Field id="slug" label="URL slug" required error={fe("slug")} hint={`/knowledge/${a.slug || "…"}`}>
          <Input id="slug" value={a.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} />
        </Field>
        <Field id="summary" label="Summary" required error={fe("summary")} hint="One or two sentences shown on article cards and in search results.">
          <Textarea id="summary" rows={2} value={a.summary} onChange={(e) => set("summary", e.target.value)} />
        </Field>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="body" className="text-sm font-semibold">Body (Markdown)<span className="text-danger"> *</span></label>
            <button type="button" className="text-xs font-semibold text-secondary" onClick={() => setPreview((p) => !p)}>{preview ? "Edit" : "Preview"}</button>
          </div>
          {preview ? (
            <div className="prose-pc min-h-80 rounded-lg border border-line p-4"><ReactMarkdown>{a.body}</ReactMarkdown></div>
          ) : (
            <Textarea id="body" rows={22} className="font-mono text-sm" value={a.body} onChange={(e) => set("body", e.target.value)} />
          )}
          {fe("body") && <p className="mt-1 text-xs text-danger">{fe("body")}</p>}
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-3 rounded-xl border border-line bg-white p-5">
          <p className="text-sm">Status: <strong className="capitalize">{a.status}</strong></p>
          <Button className="w-full" disabled={pending} onClick={() => save("published")}>{a.status === "published" ? "Update published article" : "Publish"}</Button>
          <Button className="w-full" variant="secondary" disabled={pending} onClick={() => save("draft")}>{a.status === "published" ? "Unpublish (save as draft)" : "Save draft"}</Button>
          {a.id && canDelete && (
            <Button
              className="w-full"
              variant="ghost"
              disabled={pending}
              onClick={async () => {
                if (!confirm("Delete this article permanently?")) return;
                if (await mutate(`/api/admin/articles/${a.id}`, "DELETE", undefined, "Article deleted")) router.push("/admin/articles");
              }}
            >
              <Trash2 aria-hidden className="size-4" /> Delete
            </Button>
          )}
        </div>
        <div className="space-y-4 rounded-xl border border-line bg-white p-5">
          <Field id="category" label="Category" required error={fe("category")}>
            <Input id="category" value={a.category} onChange={(e) => set("category", e.target.value)} />
          </Field>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1 accent-secondary" checked={a.isRegulatory} onChange={(e) => set("isRegulatory", e.target.checked)} />
            <span>Regulatory article <span className="block text-xs text-muted">Requires a review date and sources before publishing.</span></span>
          </label>
          <Field id="lastReviewedAt" label="Last reviewed" error={fe("lastReviewedAt")}>
            <Input id="lastReviewedAt" type="date" value={a.lastReviewedAt ?? ""} onChange={(e) => set("lastReviewedAt", e.target.value || null)} />
          </Field>
        </div>
        <div className="space-y-3 rounded-xl border border-line bg-white p-5">
          <p className="text-sm font-semibold">Sources</p>
          {a.sources.map((s, i) => (
            <div key={i} className="space-y-1.5 rounded-lg bg-offwhite p-2.5">
              <Input aria-label="Source title" placeholder="Title" value={s.title} onChange={(e) => set("sources", a.sources.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} />
              <div className="flex gap-1.5">
                <Input aria-label="Source URL" placeholder="https://" value={s.url} onChange={(e) => set("sources", a.sources.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
                <button type="button" aria-label="Remove source" className="px-2 text-muted hover:text-danger" onClick={() => set("sources", a.sources.filter((_, j) => j !== i))}><Trash2 className="size-4" /></button>
              </div>
              {fe(`sources.${i}.url`) && <p className="text-xs text-danger">{fe(`sources.${i}.url`)}</p>}
            </div>
          ))}
          <Button type="button" variant="ghost" size="sm" onClick={() => set("sources", [...a.sources, { title: "", url: "" }])}><Plus aria-hidden className="size-4" /> Add source</Button>
        </div>
      </div>
    </div>
  );
}
