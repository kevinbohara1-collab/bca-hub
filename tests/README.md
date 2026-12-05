# Student upload verification

The website requires no test tools for ordinary use. Never run test fixtures on a production project.

## Local checks

```sh
npx tsc --noEmit
npm run build
```

For a browser smoke test, install the test browsers once with `npx playwright install chromium firefox`, then run `npm run test:notes`. The test explicitly disables backend configuration so it never touches real student files.

The Edge Function can be checked with Deno 2:

```sh
deno check --no-config --node-modules-dir=none supabase/functions/upload-note/index.ts
deno test --no-config supabase/tests/upload-handler.test.ts
```

These tests exercise upload order, signature mismatch (including renamed executables), size and batch limits, unsupported HEIC, permission/honeypot checks, server metadata validation, allowed origins, API-key checks, failed metadata cleanup, and idempotent retries. They do not need real credentials.

`supabase/tests/policies.sql` runs only in an isolated PostgreSQL test database whose name matches `bca%test%`. It requires Supabase-style `anon`, `authenticated`, and `service_role` roles and the Storage bucket/object catalog, followed by `supabase/schema.sql`. The tests use a transaction and roll back all test data. The object rows in that test are catalog fixtures, **not a method for uploading or deleting real Storage files**.

## Release verification

- All five requested TypeScript/build gates passed.
- The full schema was installed and rerun on PostgreSQL 15. RLS hid pending notes, allowed verified metadata only, blocked visitor updates/deletes and unverified object inserts, and hid notes with three reports. The database enforced the 5-file rolling window and course-semester pairs.
- An isolated integration test used the actual Deno Edge Function, official Supabase JS client, PostgreSQL, PostgREST, and a byte-preserving local substitute for the hosted Storage HTTP service. Real PDF/JPEG fixtures passed through the browser uploader and were checked byte-for-byte at the object destination.
- Tests exercised pending then approved publication, immediate publishing without refresh, anonymous attribution, independent report reasons, the third-report threshold, exact PDF download, image navigation/zoom, newest-first 12-file pagination, subject/title search, and retry after a simulated outage.
- Chromium and Firefox were used at 390px width. No-backend mode renders all 42 curriculum subjects and disables uploads without a network request to Supabase.
- A concurrent seven-request database check allowed exactly five reservations. The sixth browser-local slot was rejected independently. Mobile upload and empty-library screens passed the automated WCAG 2 A/AA and 2.1 AA checks exercised here; keyboard checks covered forward/reverse focus trapping, Escape, return focus, and dependent subject selection.

The included code has **not** been deployed to a live owner-controlled Supabase project. After following the README setup, repeat its small PDF/JPG smoke test against your actual host, including your real bucket and gateway settings. Local tests do not certify the availability or configuration of an external service.
