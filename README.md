# My Portfolio Website

A full-stack personal portfolio with a private admin dashboard, built to showcase projects and serve as a talking point in technical interviews.

**Live site:** https://my-porfolio-wongteam.vercel.app  
**GitHub:** https://github.com/zhonghan04/My_Porfolio

---

## Screenshot

![Home page](docs/screenshot-home.png)

---

## Features

**Public front-end**
- Home page with featured projects
- Project list with tag filtering
- Individual project detail pages (cover image, screenshots, description, links)
- About Me page (education, skills, certifications, PDF resume download)
- Contact page

**Private admin dashboard (`/admin`)**
- Email + password login (only owner account)
- Create, edit, delete projects
- Cover image and screenshot upload (Supabase Storage)
- Tag management
- One-click publish / draft toggle
- Featured project toggle
- All changes instantly reflected on the public site

---

## Tech Stack

| Layer | Tool | Why |
|-------|------|-----|
| Framework | Next.js 16 (App Router) | Handles both front-end and back-end in one project; server components for fast page loads |
| Language | TypeScript | Catches type errors at compile time, makes refactoring safer |
| Styling | Tailwind CSS v4 | Utility-first; easy responsive design without leaving the JSX |
| Database + Auth + Storage | Supabase (PostgreSQL) | Managed Postgres with built-in auth and file storage — no need to run a separate backend server |
| Deployment | Vercel | Zero-config deployment with automatic previews on every push |

**Trade-offs I'm aware of:**
- Depends on two third-party services (Supabase + Vercel) — either could change pricing
- Supabase free tier pauses after inactivity — need to wake it before interviews
- No server-side image compression (front-end validates type + size; compression is a future improvement)

---

## Architecture

```
Browser
  │
  ├── Public pages (Server Components)
  │     └── Supabase direct client (no cookies) ──► Supabase DB (RLS: anon read published)
  │
  ├── Admin pages (Server Components + Client Components)
  │     ├── Middleware: reads session cookie → redirect if not logged in
  │     ├── Admin layout: getUser() server-side check (second layer)
  │     └── Supabase SSR client (with cookies) ──► Supabase DB (RLS: authenticated read/write)
  │
  └── Server Actions (create/update/delete)
        └── requireAuth() check at the top of every write action
```

Data flow for a public page:
1. User visits `/projects`
2. Next.js server component calls `getPublishedProjects()` using the anon key
3. Supabase checks RLS: `status = 'published'` only
4. Data is returned and rendered as HTML on the server
5. Browser receives the finished HTML (fast, SEO-friendly)

---

## Database Design

```sql
projects        -- id, title, slug, summary, description,
                -- cover_image_url, github_url, demo_url,
                -- is_featured, status, sort_order, created_at

project_images  -- id, project_id (FK), image_url, caption, sort_order

tags            -- id, name (unique)

project_tags    -- project_id (FK), tag_id (FK)  [many-to-many join table]
```

**Row Level Security (RLS):**

| Role | projects | project_images | tags | project_tags |
|------|----------|----------------|------|--------------|
| `anon` | SELECT where `status = 'published'` | SELECT | SELECT | SELECT |
| `authenticated` | SELECT, INSERT, UPDATE, DELETE (all rows) | all | all | all |

Public sign-up is disabled in Supabase Auth — only the owner account can log in.

---

## Security Practices

1. **Route protection — 3 layers:**
   - `middleware.ts`: reads session cookie, redirects unauthenticated users away from `/admin`
   - `app/admin/(dashboard)/layout.tsx`: calls `getUser()` server-side (second check)
   - Every Server Action calls `requireAuth()` at the top before any DB write

2. **Why three layers?** Hiding a button in the UI is not security. Even if someone bypasses the UI, the layout redirect stops them. Even if they bypass that, the Server Action + RLS rejects the write.

3. **Environment variables:** Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are in the front-end bundle. The anon key can only read published data (enforced by RLS). The service role key (bypasses RLS) is never used in this project.

4. **Image uploads:** Client-side validation checks file type (JPG/PNG/WebP only) and size (≤ 2 MB). Storage bucket write policies allow only authenticated users.

5. **Input validation:** All form submissions are validated server-side with Zod schemas before hitting the database.

6. **XSS:** React escapes all rendered text by default. `dangerouslySetInnerHTML` is not used anywhere.

---

## Local Setup

**Requirements:** Node.js 22+, a Supabase project

```bash
# 1. Clone
git clone https://github.com/zhonghan04/My_Porfolio.git
cd My_Porfolio

# 2. Install dependencies
npm install

# 3. Environment variables
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
# from your Supabase project: Settings > API
# Set NEXT_PUBLIC_SITE_URL to http://localhost:3000 for local development

# 4. Database setup
# Run supabase/migrations/001_initial.sql in Supabase SQL Editor
# Run supabase/migrations/002_write_policies.sql
# Create a 'project-images' storage bucket (set as Public)
# Run supabase/migrations/003_storage_policies.sql
# Publish at least one project (or run 004_seed_projects.sql):
# the production build fails if there are no published projects

# 5. Start
npm run dev
# → http://localhost:3000
```

**GitHub Actions CI** runs lint, type check, unit tests and a production build on every push and pull request to `main`. The build reads published projects from Supabase, so it fails without these repository secrets (Settings → Secrets and variables → Actions):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

---

## Challenges & Solutions

**Challenge 1: Admin login caused an infinite redirect loop**  
The `AdminLayout` runs for all routes under `/admin`, including `/admin/login`. When an unauthenticated user visited the login page, the layout would immediately redirect them back to `/admin/login` — an infinite loop.  
**Solution:** Used a Next.js App Router **route group** (`(dashboard)`) to scope the auth-checking layout only to the dashboard pages, not the login page.

**Challenge 2: Public pages loading indefinitely**  
Using the SSR Supabase client (which makes a network call to verify the auth token) for public read queries caused pages to hang in development.  
**Solution:** Created two separate clients — `getPublicClient()` using `createClient` from `@supabase/supabase-js` for all public reads, and the SSR client only for admin routes that need cookie-based authentication.

**Challenge 3: `generateStaticParams` failing at build time**  
`generateStaticParams` runs at build time, before any HTTP request. The SSR client calls `cookies()` from `next/headers`, which is only available during a request — not at build time.  
**Solution:** `getAllPublishedSlugs()` uses the direct client (no cookies), while all other server-side queries that need auth use the SSR client.

---

## Known Limitations & Future Improvements

- [ ] Client-side image compression before upload (currently only validates size)
- [ ] Drag-and-drop reordering for screenshots
- [ ] Editable About Me content via admin dashboard (currently hardcoded)
- [ ] Contact form with email notification
- [ ] Supabase free tier pauses after inactivity — need to check before interviews
