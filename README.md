# dawnova-website

The Dawnova marketing site and beta waitlist. Every sale, proven.

## Run it on your computer

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Create a file called `.env.local` next to `package.json` with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
   (Supabase dashboard > Project Settings > API. Keep the service role key secret; never commit it.)
4. Run `npm run dev` and open http://localhost:3000.

## Where things are

| What | File |
| --- | --- |
| Home page sections | `app/page.tsx` |
| All styling and colours | `app/globals.css` |
| WhatsApp number, email, socials | `app/site-config.ts` |
| Header and footer | `app/components/Chrome.tsx` |
| Logo | `app/components/brand.tsx`, `public/brand/` |
| Fee calculator | `app/components/FeeCalculator.tsx` |
| Receipt checker demo | `app/components/ReceiptChecker.tsx` |
| Waitlist form / API | `app/components/WaitlistForm.tsx`, `app/api/waitlist/route.ts` |
| Privacy and Terms | `app/privacy/page.tsx`, `app/terms/page.tsx` |

## Deploy

Pushing to GitHub (`Heddir/dawnova-website`) deploys on Vercel. Pushes to `main` go live; pushes to any other branch get a preview link.

Brand and copy rules for anyone (or any AI) editing this code are in `CLAUDE.md`.
