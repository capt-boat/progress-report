# STAGE Swim Academy — Progress Report

Bilingual (EN/TH) student progress site: a per-student "journey map" for
parents, and a password-gated roster dashboard for coaches/admin. Built with
Next.js (App Router) + TypeScript + Tailwind, reading from the
PROGRESS_TRACKER tab of the Google Sheet that `STAGE_System_Builder.gs`
builds.

## Status of this build

This was scaffolded and code-reviewed by hand, but **`npm install` and
`npm run dev` have not actually been run** — the environment this was built
in has no Node.js/npm available. The code has been checked carefully
(brace/paren balance across every file, cross-checked CSS module class names
against usage, verified the Next.js API version being used — `async
params`/`searchParams`/`cookies()` — matches the Next 15 pin in
`package.json`), but you should still treat the very first `npm install &&
npm run dev` as the real first test. If something doesn't compile, it's most
likely a dependency version conflict — check the error and I'm happy to fix
it.

## Quick start (local dev)

```bash
cd site
npm install
cp .env.local.example .env.local
npm run dev
```

Open http://localhost:3000. With no `.env.local` values set for Google
Sheets, the app runs entirely on the bundled sample data in
`data/progress_tracker.sample.csv` (9 sample students) — you don't need
Google credentials to try it out.

- Parent view: http://localhost:3000/student/mia-tanaka (or any other sample
  student — see the slugs below)
- Admin dashboard: http://localhost:3000/admin — password is whatever you
  set for `ADMIN_PASSWORD` in `.env.local` (`changeme` in the example file)

Sample student slugs from the bundled CSV: `mia-tanaka`, `james-charoenwong`,
`nara-srisawat`, `praew-boonmee`, `ethan-wu`, `ploy-anantasilp`,
`kai-thongchai`, `fah-ruangrit`, `tyler-osborne`.

## How parent links are generated

There's no separate students database — a parent link is just
`/student/<slug>`, where `<slug>` is generated automatically from the
`Student Name` cell in PROGRESS_TRACKER (lowercased, spaces → hyphens, e.g.
"Mia Tanaka" → `mia-tanaka`). If two students end up with the same slug, the
app appends `-2`, `-3`, etc. in sheet-row order — if that happens and you
want a specific student to keep the clean slug, rename the other student in
the Sheet to disambiguate (e.g. add a last-name middle initial).

To send a parent their link: open PROGRESS_TRACKER, find the student's row,
lowercase+hyphenate the name yourself (or just check the admin dashboard —
every row has a "View →" link that opens the exact parent URL), and share
`https://<your-deployed-domain>/student/<slug>`. There's no admin UI to
"copy the link" beyond that `View →` button today — see the note in
"Possible follow-ups" below if you want that formalized (e.g. a copy-link
button, or bulk link generation for a coach to paste into WhatsApp/Line).

## Connecting your Google Sheet (live data)

By default the app reads `data/progress_tracker.sample.csv`. To switch to
live data from the actual Sheet `STAGE_System_Builder.gs` builds:

1. **Create a service account** in Google Cloud Console (any project):
   - APIs & Services → Enable the **Google Sheets API**.
   - IAM & Admin → Service Accounts → Create service account (any name,
     e.g. `stage-progress-reader`). No special roles needed.
   - Open the new service account → Keys → Add Key → Create new key → JSON.
     This downloads a JSON file — keep it private, don't commit it.

2. **Share the Sheet with the service account**: open the JSON file, copy
   the `client_email` value (looks like
   `stage-progress-reader@your-project.iam.gserviceaccount.com`). In the
   actual Google Sheet, click Share and add that email as a **Viewer**
   (read-only — this app never writes to the Sheet).

3. **Set environment variables** — from the same JSON file:
   ```bash
   GOOGLE_SHEETS_ID=<the long ID in the Sheet's URL, between /d/ and /edit>
   GOOGLE_SERVICE_ACCOUNT_EMAIL=<the client_email value>
   GOOGLE_PRIVATE_KEY=<the private_key value, exactly as in the JSON, including
                        the BEGIN/END lines>
   ```
   For local dev, put these in `.env.local`. In a plain `.env` file the
   private key's embedded newlines need to stay as literal `\n` — the code
   (`lib/sheets.ts`) unescapes `\n` back to real newlines at runtime, so
   pasting the JSON's `private_key` string value in as-is (with its `\n`
   escapes intact) works. On Vercel, paste the key into the environment
   variable editor with real line breaks — Vercel preserves them.

4. Restart `npm run dev` (or redeploy). The admin dashboard footer text
   flips from "Showing sample CSV data" to "Live data from Google Sheets"
   once all three variables are set and the Sheet is reachable.

If the API call fails for any reason (Sheet ID mistyped, service account not
shared, network error), the app automatically falls back to the bundled CSV
rather than crashing — check server logs for the actual Google API error if
data unexpectedly looks like the sample set.

**Where the live fetch happens:** `lib/sheets.ts` — search for `TODO(live-sheets)`.
This is the only file that talks to the Sheets API; the CSV path in the same
file is what runs when the three env vars above aren't set.

**What's live vs. static:** PROGRESS_TRACKER (per-student level, %
complete, status, key achievement, next focus, etc.) is pulled from the
Sheet — that's the data that changes every time a coach submits the
assessment Form. The curriculum content itself (level names, goals, the 7
skills per level, EN+TH) is checked into `lib/curriculum.ts`, transcribed
directly from the `SKILL_DATA` object in `STAGE_System_Builder.gs` — the
same object that generates both the Form and the LEVEL_MATRIX tab. That
content only changes when the curriculum changes, so it isn't re-fetched on
every page load (this mirrors how `journey-map.html` already worked — it
hardcoded skill copy too). If you ever edit `SKILL_DATA` in the Apps
Script, mirror the change in `lib/curriculum.ts`.

## Admin login

Simple password gate (`ADMIN_PASSWORD` env var) — no user accounts, no
magic-link email service. On success, a signed session cookie is set (HMAC
via Web Crypto, secret from `ADMIN_SESSION_SECRET`) valid for 12 hours;
`middleware.ts` checks it on every `/admin/dashboard/*` request. If you
later want per-coach logins or magic links, that's a bigger change (needs a
user store) — flag it and it can be scoped separately.

## Deploying (Vercel)

Vercel was chosen over a static export because both the parent pages and
the admin dashboard need to read live data and (for admin) check a cookie
at request time — a static export can't do either.

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. In Vercel: New Project → import the repo.
   - If `site/` lives inside a larger repo (alongside the `.gs`/`.docx`
     reference files), set **Root Directory** to `site` in the project
     settings.
3. Add the environment variables from `.env.local.example` in Vercel's
   Project Settings → Environment Variables (`ADMIN_PASSWORD`,
   `ADMIN_SESSION_SECRET`, and the three `GOOGLE_*` ones once you have
   them).
4. Deploy. Every push to the main branch redeploys automatically.

Parent links become `https://<your-vercel-domain>/student/<slug>` and the
dashboard is at `https://<your-vercel-domain>/admin`.

## Project structure

```
app/
  page.tsx                    landing page (links to /admin)
  student/[id]/page.tsx       parent journey-map view
  admin/page.tsx              password login form
  admin/dashboard/page.tsx    roster table (protected by middleware.ts)
  api/admin-login/route.ts    verifies password, sets session cookie
  api/admin-logout/route.ts   clears session cookie
components/
  StudentJourneyView.tsx      the node-path visual, EN/TH toggle (client component)
  JourneyMap.module.css       ported from journey-map.html's <style> block
  admin/RosterTable.tsx       filterable roster table (client component)
  admin/StatusPill.tsx        status colors, matching the Sheet's conditional formatting exactly
lib/
  curriculum.ts                level/skill content, transcribed from SKILL_DATA in STAGE_System_Builder.gs
  sheets.ts                    Google Sheets API call + CSV fallback + 60s cache
  progress.ts                  parses raw Sheet/CSV rows into typed records, generates slugs
  auth.ts                      password check + session token (Web Crypto, Edge-compatible)
  i18n.ts                      small EN/TH UI string dictionary
data/
  progress_tracker.sample.csv  bundled sample data (9 students) used when no Sheet is connected
public/characters/             the 11 level mascot images, extracted from journey-map.html
```

## Possible follow-ups (not built)

- A "copy parent link" button or bulk link export from the admin dashboard.
- Per-coach admin logins instead of one shared password.
- Editing anything from the admin dashboard (it's read-only, matching "do
  not duplicate the data" — all edits happen in the Sheet/Form as before).
