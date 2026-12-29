# Abdelrahman Mostafa — Portfolio (Next.js + Admin Dashboard)

Personal portfolio for Abdelrahman Mostafa Abdelrazek, Full-Stack Developer.
Arabic RTL, black + muted emerald. Programming-only content.

## Admin dashboard
- URL: `/admin` — **not linked anywhere on the public site**.
- Protected by password login (`ADMIN_PASSWORD`) with a signed httpOnly
  cookie session (`SESSION_SECRET`). Visitors never see it.
- Edits every section: hero, about/stats, experience, skills, projects
  (add/edit/delete/reorder/category/featured), services, leadership,
  contact/social, theme colors, section visibility.
- Contact-form messages are stored and viewable in the dashboard
  (WhatsApp handoff still works).

## Storage
Content and messages live in **Vercel Blob** (`content.json`,
`messages.json`). Until a Blob store is connected, the site serves the
seed content in `lib/content.ts` and dashboard saves do not persist.

## Deploy on Vercel
1. Import this repo in Vercel — Framework Preset: **Next.js** (auto-detected),
   root directory `./`, no build-command changes.
2. Project → Settings → Environment Variables, add:
   - `ADMIN_PASSWORD` — strong password only you know
   - `SESSION_SECRET` — long random string (e.g. `openssl rand -hex 32`)
3. Project → Storage → Create **Blob** store and connect it to the project
   (`BLOB_READ_WRITE_TOKEN` is added automatically).
4. Redeploy. Open `/admin`, log in, edit, save — the public page updates
   immediately.
5. Custom domain (e.g. `abdelrahman-dev.is-a.dev`): add it in
   Settings → Domains and point its CNAME to `cname.vercel-dns.com`.
   If Vercel asks for ownership verification, add the TXT record it shows.

## Local development
```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD + SESSION_SECRET
npm run dev
```
