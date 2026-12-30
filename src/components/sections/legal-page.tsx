import type { ReactNode } from "react";
import { Container } from "../layout/container";
import { site } from "@/lib/site";
import { PageHero } from "./page-hero";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} breadcrumbs={[{ label: title }]} intro={<span className="text-base">Last updated: {site.legal.updated}</span>} />
      <Container className="py-section">
        <div className="prose-pc">{children}</div>
      </Container>
    </>
  );
}
