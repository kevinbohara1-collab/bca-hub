# BCA Hub

A responsive, independent study website for BCA students at Far Western University, Nepal. Built with React, TypeScript, Vite, and Tailwind CSS v4.

Website creator: **Bhushan Bohara**.

## Run in VS Code

1. Install [Node.js](https://nodejs.org/) 22.12 or newer. npm is included with Node.js.
2. Extract the ZIP. In VS Code, choose **File > Open Folder** and select the `bca-hub` folder containing `package.json`.
3. Choose **Terminal > New Terminal**. Run the following commands one at a time:

```sh
npm ci
npm run dev
```

4. Open the **Local** URL printed in the terminal, usually `http://localhost:5173`. Keep the terminal open while using the website. Press `Ctrl+C` to stop it.

The first installation needs an internet connection. The lesson library works without an account, database, or environment file. The optional student-upload library requires the Supabase setup below. Without it, Student Notes still shows all subjects and clearly disables uploading. Use the Vite development server rather than opening `index.html` directly or using the Live Server extension.

To start the site again, run `npm run dev` from the same folder. Changes you save in VS Code appear automatically in the browser.

### Where to edit

- `src/App.tsx`: the application entry and page navigation.
- `src/components/`: the home page, subject browser, lesson reader, and other interface components.
- `src/data/`: subjects, explanations, worked examples, and quiz questions.
- `src/index.css` and `src/styles/`: typography, colours, layout, and responsive styles.
- `public/images/`: locally hosted campus illustrations.

### Production build

Run `npm run build`, then serve the `dist/` directory. Use `npm run preview` to inspect that build locally. Hash-based routes support direct lesson links without server-side rewrite rules.

### If it does not start

- **npm is not recognized:** install Node.js and reopen VS Code.
- **package.json not found:** open the extracted folder that contains `package.json`, not its parent folder.
- **Port 5173 is occupied:** use the alternate Local URL printed by Vite.
- **PowerShell blocks npm.ps1 on Windows:** select Command Prompt in the VS Code terminal menu, or use `npm.cmd ci` and `npm.cmd run dev`.

## Study features

- All 15 courses in Semesters I to III, plus the same six selected subjects from Semesters IV to VIII.
- 91 detailed syllabus-unit guides: 31 in Semester I, 29 in Semester II, and 31 in Semester III. Each contains explanations, a worked example, an exercise with a worked solution, and an explained multiple-choice question.
- Units 1-3 in each of the 15 courses have beginner-friendly, topic-by-topic readings: 45 revised units and 255 explanatory sections. The remaining 46 syllabus units and the content of Semesters IV-VIII are unchanged.
- The 18 overlapping early-semester quick guides are retired. The library contains 91 syllabus units and the unchanged 14 later-semester readings. Introduction to IT has exactly six units, with completion measured out of six.
- Unicode Nepali notes with a locally bundled Devanagari font, course-specific assessment details, and runnable Python lab downloads for the algorithm exercises in BCAC235 Units 5 and 6.
- Subject and topic search, semester filters, and grid or list browsing.
- Subject and lesson bookmarks, reading history, and completion tracking in local browser storage.
- Keyboard-accessible search: use `/`, `Ctrl+K`, or `Cmd+K`, navigate with arrow keys, and open a result with Enter.
- Semester outlines with course codes and links to available lessons.

## Content and assets

### Student Notes

The Student Notes page groups contributions under all 42 entries in the eight-semester course cycle, independently of the unit lessons. Visitors do not need accounts. They can share PDFs and photos, browse by semester, search by subject or title, open a viewer, and report a file. There is no folder scanner or unit-level upload library.

## Enable student uploads: one-time Supabase setup

### 1. Create your project

Sign in at [supabase.com/dashboard](https://supabase.com/dashboard). Create a **Free** project, choose a region, and save its database password in a password manager. Wait for provisioning. A fresh, dedicated project is easiest. You do not need to turn on anonymous Auth sign-ins: this app uses the public `anon` database role, not user accounts.

### 2. Run the complete SQL file

In the dashboard, open **SQL Editor > New query**. Open `supabase/schema.sql` in VS Code, copy **the entire file**, paste it into the SQL editor, and click **Run**. The script runs in a transaction and can be rerun without deleting notes or resetting your approval setting. Use a fresh project rather than applying it blindly over unrelated tables with the same names.

This creates `public.notes`, `public.note_settings`, `public.note_reports`, the course/semester whitelist, private rate-limit and validation records, reporting and listing functions, RLS policies, and a **public** Storage bucket named `study-notes`. Ensure the project's **Data API** is enabled and includes the `public` schema. Do **not** expose `bca_private` in the Data API settings.

### 3. Check the Storage bucket

Open **Storage**. The SQL already creates `study-notes`; do not create a second bucket. Its public setting is on, its per-file limit is **10,485,760 bytes (10 MiB, labelled 10 MB in the UI)**, and its allowed MIME types are `application/pdf`, `image/jpeg`, `image/png`, `image/webp`. The project's global file-size limit must allow this size as well.

If you prefer creating the bucket first, choose **New bucket**, name it exactly `study-notes`, and select **Public**. Then run the full SQL so it sets the limits and policies. Do not add a broad “everyone may upload/update/delete” policy. Public file delivery does not mean public write access.

### 4. Deploy the required upload validator

The site remains static. A Supabase **Edge Function** checks the real file bytes before saving; it is necessary because a SQL Storage policy cannot inspect an uploaded file's contents. Without this deployment, reading existing notes works but new submissions cannot be saved.

In the VS Code terminal, from the project folder, run:

```sh
npx supabase login
npx supabase functions deploy upload-note --project-ref YOUR_PROJECT_REF --no-verify-jwt --use-api
```

Replace `YOUR_PROJECT_REF` with your project reference from project settings, usually the first part of `https://YOUR_PROJECT_REF.supabase.co`. The command deploys `supabase/functions/upload-note/` **and its imported `_shared` file**. The included `supabase/config.toml` configures this genuinely public submission function; `--use-api` bundles it without local Docker. CLI login credentials belong in your own CLI session, never in `.env` or the website.

The function checks the project's public API key, consent, metadata, file signature and size; applies a database-backed quota; then stores verified bytes under a **new random UUID filename**. Only this trusted function can create the short-lived validation reservation. It inserts the note using the public client's RLS permissions. Failed writes attempt cleanup, and retrying the same selected file is idempotent within the reservation window. Requests carry one file at a time, with up to five in a submission.

Supabase supplies the function's server credentials automatically. Both legacy injected keys and current named-key dictionaries are supported. **Do not paste the service-role key, `sb_secret_...` key, database password, or a Supabase personal access token into the frontend.**

Optional: in **Edge Functions > Secrets**, set `BCA_ALLOWED_ORIGINS` to a comma-separated list such as `https://your-site.netlify.app,http://localhost:5173`. Include the exact scheme, hostname, and port with no trailing slash. Leaving it unset permits cross-origin public participation. An origin allowlist is not a substitute for quotas, validation, or RLS.

### 5. Fill in your website's environment file

Open your project's **Connect** panel or **Settings > API Keys**. Copy the **Project URL** and the **publishable key** (`sb_publishable_...`) or legacy **anon public** key. Do not copy a secret/service-role key. Make a copy of `.env.example` called `.env` beside `package.json`. Fill in:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_PUBLISHABLE_OR_ANON_KEY
VITE_REQUIRE_APPROVAL=true
```

Replace these placeholders with your own public project values. The repo template has no keys. `.env` and other local environment files are ignored by Git. Stop and restart `npm run dev` after changing them. Open the Local address in Firefox and choose **Student Notes**. Missing or invalid public configuration leaves the page usable with “Uploads are not set up yet.”

**The anon/publishable key is public by design.** Vite variables prefixed with `VITE_` are visible to visitors. Security comes from RLS, limited grants, server validation, and the quota functions, not hiding that key. The service-role/secret key bypasses RLS: never put it in a `VITE_` variable or in the website code. If a secret was ever deployed, rotate it; removing it from a later build is not enough.

The normal dev/build commands check public environment variables before starting Vite and refuse recognizable privileged Supabase keys. This check does not replace careful secret handling.

### 6. Make a small test upload

Choose a subject's upload icon. Check the preselected semester and subject, enter a title, choose a small genuine PDF and JPG, and confirm the permission/privacy checkbox. After success, check **Table Editor > notes** for two pending rows and **Storage > study-notes** for two UUID-named objects. The original filenames are not used as Storage paths. The name field is optional and blank names display as “Anonymous.”

In **Table Editor > notes**, set one row's `status` to `published`. Reload the notes page, or return to the tab after a short interval. The approved file appears under the matching course; a pending or rejected one must not. Test the PDF viewer, photo gallery, and a download. Recently published immediate-mode uploads refresh the library automatically. Lists are newest-first with 12 files per page and a **Load more** button.

### 7. Approve, reject, report, and delete

- **Approve:** inspect the actual file in Storage, check its subject, ownership and private information, then set `notes.status` to `published` in Table Editor. This is review by the site owner, not endorsement by FWU.
- **Reject:** set `status` to `rejected`; the row is excluded by RLS. Review rejected files periodically instead of allowing unused objects to fill the bucket.
- **Reports:** visitors choose a reason. `report_note(id, reason)` stores it in `note_reports` and increments the count atomically. Only the owner can inspect report records. The same network identity cannot report the same note twice; reports are also limited to one per 30 seconds and five per rolling hour. At **three reports** the note disappears from all public listings, counts and searches. Review the reasons before deciding whether to reject or restore it. To restore a cleared report, explicitly reset `report_count` below 3 and leave `status=published`; do not blindly clear all reports.
- **Delete completely:** reject the row first; copy its `file_path`, delete that exact object in **Storage > study-notes**, then delete the matching row in **Table Editor > notes**. Deleting a metadata row alone does not delete file bytes. Do not delete rows directly from `storage.objects` with SQL; use the Storage dashboard/API.

**Important public-bucket limitation:** pending, rejected, and reported rows cannot be read by anonymous clients, and visitors cannot list the bucket. However, a public bucket serves a file to **anyone who already knows its exact URL**, independent of a note's moderation status. Hiding a row is not confidential quarantine or complete removal. For a takedown, delete the Storage object too; previously saved or cached copies cannot be recalled. Use a private bucket with signed URLs instead if confidential pre-publication files are required.

### 8. Change approval mode, if desired

`REQUIRE_APPROVAL` in `src/config.ts` defaults to true. The database independently enforces the owner-controlled `public.note_settings.require_approval` value, also true by default. To allow immediate publishing, uncheck **require_approval** on the one settings row and set `VITE_REQUIRE_APPROVAL=false` in the website environment. Restart locally or **rebuild and redeploy**. To restore review-first mode, set both back to true. A mismatch is rejected, rather than trusting a browser-selected status. Existing rows retain their current status.

### 9. Deploy the static website

Upload the project to your Git repository **without `.env`**. In Netlify, Vercel, or Cloudflare Pages, import that repository and use the project folder containing `package.json` as the root. Choose the **Vite** preset when offered. Use `npm run build` as the build command, `dist` as the output directory, and Node 22.12 or later. Configure the same `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_REQUIRE_APPROVAL` in the host's build environment, for both production and any intended preview deployments. Trigger a new deployment after changing them. The Supabase Edge Function is deployed separately in step 4, not by the static host.

Hash routes, including `#/notes`, do not need special server rewrites. After deployment, repeat the small upload test on the real domain. If using the optional origin allowlist, add this domain to it.

### Free tier and practical limits

Supabase's published Free allowances include **1 GB of file storage**, **500 MB of database size per project**, **5 GB of uncached egress and 5 GB of cached egress**, and **500,000 Edge Function invocations per billing period**. Free organizations are limited to two active free projects across the owner's organizations, and an inactive free project may pause after about a week. Storage usage includes pending/rejected files until deleted. Repeated downloads consume egress even though they do not create new notes. Check [current pricing](https://supabase.com/pricing) and [billing quotas](https://supabase.com/docs/guides/platform/billing-on-supabase) before launch, as plans can change. Monitor the project's Usage dashboard and avoid publishing copyrighted course packs.

The app sets its own lower limit: **10 MiB per file, five files per selection, five per rolling hour**. Browser-local timestamps provide immediate feedback, and PostgreSQL uses serialized, rolling-hour reservations independently of localStorage. The server hashes the hosted gateway's IP with a private random salt; raw addresses and original filenames are not stored in note rows. Shared-campus networks may share a quota. Missing trusted network information uses a single conservative shared quota. If self-hosting Supabase, ensure your trusted ingress **overwrites** the identity header instead of accepting it from clients. These limits deter basic spam but are not a proof of unique human identity; there is no required CAPTCHA.

JPEG, PNG, WebP and PDF signature checks are performed in the browser and again on the **actual bytes** in the Edge Function. Bucket limits, metadata checks, semester/course foreign keys, and one-time validated reservations protect direct API writes. HEIC/HEIF is not converted; export those images as JPG first. Format validation is **not antivirus scanning** and does not remove EXIF, PDF metadata, names, phone numbers, or content visible in photos. Students should crop/redact private information before sharing and the owner should review it before approval.

### If uploads are not working

- **Button disabled:** check the public URL/key in `.env`, confirm the filename is not `.env.txt`, and restart/rebuild. An empty backend is intentional when these values are missing.
- **Library cannot load:** run all of `supabase/schema.sql`, check the project is active, and confirm Data API access to `public`. Use **Retry** on the page.
- **Upload service unavailable / 404:** deploy `upload-note` from this exact project, including its `_shared` imports. Inspect Edge Function logs; do not print secrets or uploaded file contents.
- **Approval mismatch:** match the frontend build flag and the single dashboard settings row, then rebuild.
- **Hourly limit:** wait an hour; clearing browser storage does not reset the server quota. A failed connection may have saved a file; retry the same selected item so its request ID is reused.
- **Pending upload not displayed:** approve it, check that it has fewer than three reports, then refresh. Visitors cannot see pending rows, including their own.
- **A browser cannot preview a PDF:** use its Open in new tab or Download link. The app uses the browser's PDF viewer, not a bundled PDF engine.

## Course content

The application entry is `src/App.tsx`. Later-semester readings live in `src/data/data-and-web.ts` and `src/data/advanced.ts`. The shared data model is in `src/data/types.ts`.

The notes are editable Markdown files under `src/data/units/semester-1/`, `semester-2/`, and `semester-3/`, one per course code. Unit titles, order, and hours follow the supplied transcription. Each unit has explanatory sections, a worked example, practice, a solution, and a quiz. The correct quiz choice begins with an asterisk. Revised units have a topic index, numbered walkthroughs, comparison tables, and flow diagrams where useful. These are independent study notes, not the official syllabus. Runnable lab files are in `src/data/labs/`.

Using an older local copy? Extract the new ZIP into a separate folder so you do not overwrite your own edits. Open that folder in VS Code, run `npm ci`, then `npm run dev`. Use the same Firefox profile, host, and port to access existing local learning data. Old short-guide URLs, bookmarks, and recent reads point to their corresponding units. Existing unit completions remain completed; completing only a retired short guide does not mark an entire expanded unit complete. Such guides map to recent reading history instead.

Semester assignments and course codes are based on the **FWU BCA programme course cycle, 2082**. The complete semester outline is in `src/data/curriculum.ts`. The study notes are explanatory material, not official university publications.

Consult the [FWU Faculty of Humanities and Social Sciences syllabus directory](https://facultyhumanities.fwu.edu.np/academic/syllabuses.html) for official documents and revisions.

The Himalayan study illustration is served as optimized WebP artwork from `public/images/`. Fonts are bundled locally; the interface has no runtime dependency on a font CDN or a third-party API.

## Manuscript verification

The original academic manuscripts are preserved. Run `npm run notes:audit` for a structural and length audit. The saved real execution outputs in `src/data/exampleOutputs.json` refer to the 45 reviewed teaching programs. These are study materials, not official university publications.
