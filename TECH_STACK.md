# Tech Stack & Why

## Next.js (React Framework)
**Used for:** All pages — both public front-end and private admin dashboard in one project.

**Why over plain React or Express:** Next.js handles routing, server-side rendering, and API logic in one place. No need to run a separate backend server. Server Components fetch data on the server before sending HTML to the browser, which is faster and better for SEO.

## TypeScript
**Used for:** All `.ts` and `.tsx` files.

**Why over JavaScript:** TypeScript catches mistakes at compile time (e.g. wrong field names, missing props). This matters especially when working with Supabase data — the types match the database schema exactly, so runtime errors are rare.

## Tailwind CSS v4
**Used for:** All styling.

**Why over plain CSS or Bootstrap:** Utility classes keep styles next to the JSX. No switching between files. Responsive design (`md:`, `lg:`) is built in. Tailwind v4 uses CSS variables instead of a config file, which makes theming (dark/light mode) straightforward.

## Supabase (PostgreSQL + Auth + Storage)
**Used for:** Database, login, image uploads.

**Why over Firebase or building your own backend:** Supabase is a real PostgreSQL database — industry-standard SQL, not a NoSQL document store. Row Level Security (RLS) enforces access rules at the database level, so even if the app code has a bug, unauthorized writes are still blocked. Auth and Storage are built in, eliminating the need for extra services.

**Trade-off:** Supabase free tier pauses after inactivity. Need to wake it up before demos.

## Vercel
**Used for:** Hosting and deployment.

**Why over Netlify or self-hosting:** Vercel is built by the Next.js team. Zero configuration required — just connect GitHub and it deploys automatically on every push. Edge CDN means fast load times globally.

## Zod
**Used for:** Server-side form validation in Server Actions.

**Why over manual validation:** Zod defines the schema once and validates + transforms data in one step. Errors are structured and easy to display per-field.
