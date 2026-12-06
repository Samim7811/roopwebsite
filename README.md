# Roofing Pro

A clean, mobile-first roofing contractor website with an interactive 3D house, service pages, project gallery, estimate calculator and lead capture.

## Run locally
- Node.js 20+
- `npm install`
- Copy `.env.example` to `.env.local` and add Supabase values to enable lead storage
- `npm run dev`

## Deploy
Import this repository into Vercel. Framework preset: Next.js. Build command: `npm run build`. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` after running `supabase/schema.sql` in your Supabase SQL Editor.

All company information, testimonials, pricing and project examples are clearly demo content and must be replaced with verified business details before launch.