import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/article-editor";
import { AdminPageHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "New article" };

export default async function NewArticlePage() {
  const user = await requireUser();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="New article" />
      <ArticleEditor
        canDelete={user.role === "admin"}
        initial={{ title: "", slug: "", summary: "", body: "", category: "Explainer", isRegulatory: false, sources: [], lastReviewedAt: null, status: "draft" }}
      />
    </div>
  );
}
