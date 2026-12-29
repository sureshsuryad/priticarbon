import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import Link from "next/link";
import { AdminPageHeader, DataTable } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Articles" };

export default async function ArticlesPage() {
  await requireUser();
  const db = await getDb();
  const rows = await db
    .select({ id: articles.id, title: articles.title, slug: articles.slug, status: articles.status, category: articles.category, isRegulatory: articles.isRegulatory, lastReviewedAt: articles.lastReviewedAt, publishedAt: articles.publishedAt, updatedAt: articles.updatedAt })
    .from(articles)
    .orderBy(desc(articles.updatedAt));

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Knowledge Centre articles" description="Draft, review and publish articles." actions={<ButtonLink href="/admin/articles/new" size="sm">New article</ButtonLink>} />
      <DataTable head={["Title", "Category", "Status", "Published", "Last reviewed", "Updated"]} empty={rows.length === 0}>
        {rows.map((a) => (
          <tr key={a.id}>
            <td>
              <Link href={`/admin/articles/${a.id}`} className="font-semibold text-secondary hover:underline">{a.title}</Link>
              {a.isRegulatory && <Badge tone="amber" className="ml-2">Regulatory</Badge>}
            </td>
            <td>{a.category}</td>
            <td><Badge tone={a.status === "published" ? "green" : "neutral"}>{a.status === "published" ? "Published" : "Draft"}</Badge></td>
            <td className="text-muted">{formatDate(a.publishedAt)}</td>
            <td className="text-muted">{formatDate(a.lastReviewedAt)}</td>
            <td className="text-muted">{formatDate(a.updatedAt)}</td>
          </tr>
        ))}
      </DataTable>
    </div>
  );
}
