import type { ReactNode } from "react";
import { Container } from "../layout/container";
import { PageHero } from "./page-hero";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} breadcrumbs={[{ label: title }]} intro={<span className="text-base">Last updated: {updated}</span>} />
      <Container className="py-14">
        <div className="prose-pc max-w-3xl">{children}</div>
      </Container>
    </>
  );
}
