# suniltolani.com

Personal website of Sunil Tolani, with its own content studio.

- **Website:** https://suniltolani.com (server-rendered from Studio content, Next.js on Vercel)
- **Studio:** https://suniltolani.com/studio (Payload CMS, sign-in by emailed link)
- **Guide for editors (Indonesian):** [docs/panduan-studio.md](docs/panduan-studio.md)

## How it fits together

| Part | Where |
| --- | --- |
| Page templates | `src/site/` (one file per section; all text escaped, links checked) |
| Content model | `src/globals/`, `src/collections/` |
| Studio look | `src/components/studio/`, `src/app/(payload)/custom.css` |
| Styles, scripts, original photos | `public/` |
| Tests | `tests/` (run in GitHub Actions with a throwaway Postgres) |

Services: Neon Postgres and Vercel Blob (connected through Vercel Storage), Resend for sign-in email.
Secrets live only in Vercel environment variables: `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `PAYLOAD_SECRET`, `ADMIN_EMAIL`, `RESEND_API_KEY`.

## Changing the code

- Only `main` deploys. It shares its database with nothing else.
- A change to a field needs a migration: `npx payload migrate:create <name>`. CI fails when one is missing.
- If the database is unreachable, visitors get the snapshot in `src/site/snapshot.ts`.
