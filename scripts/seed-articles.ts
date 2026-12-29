// Seeds the starter Knowledge Centre articles as DRAFTS (skips slugs that exist).
// Pass --publish ONLY for local demos: real articles must be reviewed first.
import { createDatabase } from "../src/lib/db/client";
import { articles } from "../src/lib/db/schema";
import { SEED_ARTICLES } from "../src/content/seed-articles";

async function main() {
  const publish = process.argv.includes("--publish");
  const { db, close } = await createDatabase();
  const rows = await db
    .insert(articles)
    .values(
      SEED_ARTICLES.map((a) => ({
        ...a,
        status: publish ? ("published" as const) : ("draft" as const),
        publishedAt: publish ? new Date() : null,
        lastReviewedAt: null,
      })),
    )
    .onConflictDoNothing({ target: articles.slug })
    .returning({ slug: articles.slug });
  console.log(`Seeded ${rows.length} article(s) as ${publish ? "PUBLISHED (demo only)" : "drafts"}.`);
  await close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
