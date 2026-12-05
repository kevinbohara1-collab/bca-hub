# BCA Hub handoff

## What this project is

A React 19 + Vite + TypeScript + Tailwind v4 study website for Far Western University BCA students in Nepal. Study routes are hash-based. The upload library uses Supabase, but the app must still build and display without environment keys.

## Start or resume

```sh
npm ci
npm run dev
```

For production:

```sh
npm run build
```

Do not commit or share `.env`. Keep `supabase/`, upload handlers, routes, saved-progress keys and the existing `src/data/` content unless a task explicitly asks for changes.

## Current academic-note state

`reports/progress.md` is the authoritative resumable checklist. At the last audit, all 91 Semester I-III units were below the requested 2,000-prose-word minimum. No course has been marked complete.

The syllabus content has been supplied in conversation as text. Save it at the repository root as `BCA_Syllabus_Sem1-3.txt` before an editorial rewrite. Use that file, not invented unit topics, as the source of truth.

## Resume work

```sh
node scripts/audit-chapters.mjs --course BCAC234
npm run build
```

Order: BCAC234, BCAC235, BCAM233, BCAS232, BCAE231, BCAC123, BCAC124, BCAC125, BCAM122, BCAE121, BCAC113, BCAC114, BCAC115, BCAM112, BCAN111.

The strict audit currently requires 2,000-3,600 prose words per unit and 300-600 words per thematic section. Fenced code blocks are excluded from word counts. A failing audit is expected until a course is actually rewritten and checked against the syllabus.

## Important

- Do not rewrite all course content merely to satisfy word counts.
- Every syllabus objective and practical item must be covered.
- Keep unit header lines and their order unchanged.
- Verify code, calculations, result rows and tables before presenting them.
- Run the course audit and production build before marking a course done.
- Update `reports/progress.md` and create a progress ZIP after each completed course.
