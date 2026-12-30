# Priti Carbon website — Release 1

The information and enquiry website for Priti Carbon, with a private admin dashboard. It implements the *Priti Carbon Website Development Blueprint*.

> **Release 1 is an enquiry website, not a trading platform.** It has no checkout, escrow, wallets or live trading, and no public marketplace. Supplier submissions are private and never published automatically.

**Stack:** Next.js 16 (App Router, TypeScript, Cache Components) · Tailwind CSS v4 · PostgreSQL (Neon) with Drizzle ORM · React Hook Form + Zod · Resend for email · S3-compatible private storage for documents · Vercel hosting.

The previous Django prototype is kept on the [`legacy-marketplace`](https://github.com/sureshsuryad/priticarbon/tree/legacy-marketplace) branch.

---

## Quick start (local)

Requires Node.js 20.9 or later.

```bash
npm install
npm run db:migrate                      # creates the local database in ./.data
npm run admin:create -- --email you@example.com --name "Your Name"   # prints a password
npm run db:seed-articles                # optional: 8 starter articles, as drafts
npm run dev
```

The site runs at <http://localhost:3000> and the admin at <http://localhost:3000/admin>.

Without `DATABASE_URL`, an embedded Postgres ([PGlite](https://pglite.dev)) stores data in `./.data`. It is single-process, so stop `npm run dev` before running a script against it. Without email or storage keys, emails are logged as *skipped* and uploads are saved to `./storage`. See `.env.example` for every setting.

Vercel previews show dummy company details and the unreviewed starter articles so the finished layout can be checked. They come from `sample` in `src/lib/site.ts` and never appear on the live site. Use `SAMPLE_DETAILS=1` to see them locally.

| Command | Purpose |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm test` | Unit and integration tests (Vitest, in-memory Postgres) |
| `npm run lint` / `typecheck` | ESLint / TypeScript |
| `npm run db:generate` | Create a migration after editing `src/lib/db/schema.ts` |
| `npm run db:migrate` | Apply migrations (uses `DATABASE_URL_UNPOOLED` when set) |
| `npm run admin:create -- --email … --name … [--role staff]` | Create an admin, or reset their password |
| `npm run db:seed-articles` | Add starter Knowledge Centre articles as drafts |

## Deploying (free tiers)

1. **Neon**: create a project, choose a region near India (for example AWS Singapore), and copy both the **pooled** and the **direct** connection strings.
2. **Vercel**: import the GitHub repository. Set the env vars from `.env.example` for Production (and Preview if wanted):
   - `DATABASE_URL` (pooled) and `DATABASE_URL_UNPOOLED` (direct)
   - `SESSION_SECRET` (`openssl rand -base64 32`)
   - `NEXT_PUBLIC_SITE_URL` (your final `https://` domain) and the company details
   Vercel runs `npm run vercel-build`, which applies migrations and then builds.
3. **Create the first admin** against the production database, from your computer:
   `DATABASE_URL=<direct url> npm run admin:create -- --email … --name …`
4. **Email**: create a Resend account, verify your domain, then set `RESEND_API_KEY`, `EMAIL_FROM` and `NOTIFICATION_EMAIL`.
5. **Document storage**: create a **private** bucket on Cloudflare R2 (generous free tier), AWS S3 or Neon Object Storage, then set the `S3_*` variables. On Vercel, uploads are disabled until this is set, and the forms say so.
6. Add your domain in Vercel (HTTPS is automatic). Then check **Admin → Settings → Launch readiness**.

## How it is organised

```
src/app/(website)/      Public pages (sitemap from the blueprint)
src/app/admin/          Admin login + dashboard (protected)
src/app/api/            Public enquiry endpoints and /api/admin/* endpoints
src/components/         UI kit, layout, page sections, forms, admin components
src/content/            Source links and starter articles
src/lib/db/             Drizzle schema, client and migrations runner
src/lib/validation/     Zod schemas shared by browser and server
src/lib/leads.ts        Enquiry intake: spam checks, storage, transaction, emails
drizzle/                SQL migrations
scripts/                migrate, create-admin, seed-articles
tests/                  Vitest tests
```

**Customer journeys and endpoints**

| Journey | Page | Endpoint |
|---|---|---|
| General enquiry | `/contact` | `POST /api/enquiries` (`kind: "general"`) |
| Companies | `/services/corporate-carbon-consulting` | `POST /api/enquiries` (`kind: "corporate"`) |
| Project developers | `/services/carbon-project-development` | `POST /api/projects` (with documents) |
| Buyers | `/buyers` | `POST /api/buyers` |
| Suppliers | `/suppliers` | `POST /api/suppliers` (with documents) |

Documents are sent with the project or supplier form as `multipart/form-data`, so there is no separate `/api/uploads` endpoint. Limits: up to 5 files and 4 MB in total, because Vercel caps request bodies at 4.5 MB. Types are checked by their content, not only their extension: PDF, DOCX, XLSX, CSV, JPG, PNG, KML.

**Admin endpoints** (`/api/admin/*`) check the session on the server, check the request origin (CSRF defence), and record important actions in `audit_logs`. Team, settings and article deletion are admin-only; staff can manage leads, projects and articles.

**Data rules from the blueprint**

- Estimated, verified, issued, transferred and retired quantities are separate fields. Issued credits can only be recorded once a project's status is *Credits issued* or *Retired*.
- A project enquiry creates a project with status *Potential project* and the submitter's **unverified** estimate only.
- A supplier's available quantity is only accepted for issued credits. `public_display_permitted` defaults to false.
- Regulatory articles cannot be published without a *last reviewed* date and at least one source.

## Security

| Checklist item | Status |
|---|---|
| HTTPS | Vercel; HSTS header set in `next.config.ts` |
| Protected admin routes and server-side permission checks | `requireUser()` on every admin page, `guardAdmin()` on every admin API |
| Validation on both sides | Shared Zod schemas |
| Rate limiting | 5 enquiries per 15 min per IP; 5 failed logins per 15 min per IP |
| Spam protection | Honeypot field and minimum fill time |
| File type and size checks | Magic-byte detection, size limits, sanitised names |
| Malware scanning | **Not yet**: files are marked untrusted in the admin. Add a scanner (for example Cloudflare or ClamAV via a queue) before high volume. |
| Private document storage | Private bucket; files only downloadable through an authenticated, audited admin route; no public URLs |
| Secrets in environment variables | Yes |
| Admin activity logs | Admin → Activity log |
| Passwords and sessions | bcrypt; random session tokens stored only as SHA-256 hashes; httpOnly, SameSite=Lax, Secure cookies; 7-day expiry |
| Privacy notice | `/privacy-policy` (draft) |

## Launch checklist

- [x] Official logo in `public/images/logo.svg` and `src/app/icon.svg`.
- [ ] Set company details (`NEXT_PUBLIC_COMPANY_*`, contact email and phone).
- [ ] Have the **privacy policy** and **terms** reviewed by a lawyer, and replace every `[bracketed]` placeholder.
- [ ] Add real team members on `/about` (see the TODO in that page).
- [ ] Have the carbon-market pages reviewed. Then set `MARKET_CONTENT_REVIEWED` in `src/content/sources.ts` to show the "last reviewed" date.
- [ ] Review, edit and publish the seeded articles; set each one's *last reviewed* date.
- [ ] Configure email and storage, then check **Admin → Settings**.
- [ ] Submit each form once in production and confirm the emails arrive.
- [ ] Optional: Plausible analytics (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN`), error monitoring (for example Sentry), and a Content-Security-Policy header.

## Later releases

Direct-to-storage presigned uploads for large files (over 4 MB), malware scanning, buyer and supplier portals, Hindi translation, and any marketplace functionality — subject to legal and regulatory advice.
