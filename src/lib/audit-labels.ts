export const AUDIT_LABELS: Record<string, string> = {
  login: "signed in",
  login_failed: "failed sign-in attempt",
  lead_updated: "updated an enquiry",
  lead_note_added: "added a note to an enquiry",
  project_updated: "updated a project",
  article_created: "created an article",
  article_updated: "edited an article",
  article_published: "published an article",
  article_unpublished: "unpublished an article",
  article_deleted: "deleted an article",
  user_created: "added a team member",
  user_updated: "updated a team member",
  document_downloaded: "downloaded a document",
  document_reviewed: "reviewed a document",
  settings_updated: "changed settings",
};

export function describeAudit(action: string, details: Record<string, unknown> | null) {
  const label = AUDIT_LABELS[action] ?? action;
  const subject = details?.reference ?? details?.title ?? details?.name ?? details?.email;
  return subject ? `${label} — ${String(subject)}` : label;
}
