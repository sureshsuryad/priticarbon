import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { ArticleEditor } from "@/components/admin/article-editor";
import { AdminPageHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Edit article" };

export default async function EditArticlePage({ params }: PageProps<"/admin/articles/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const db = await getDb();
  const [a] = await db.select().from(articles).where(eq(articles.id, id));
  if (!a) notFound();
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Edit article"
        actions={a.status === "published" ? <Link href={`/knowledge/${a.slug}`} target="_blank" className="text-sm font-semibold text-secondary">View on site ↗</Link> : undefined}
      />
      <ArticleEditor
        canDelete={user.role === "admin"}
        initial={{ id: a.id, title: a.title, slug: a.slug, summary: a.summary, body: a.body, category: a.category, isRegulatory: a.isRegulatory, sources: a.sources, lastReviewedAt: a.lastReviewedAt, status: a.status }}
      />
    </div>
  );
}
