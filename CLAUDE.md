@AGENTS.md

# Dawnova website

Marketing site and beta waitlist for Dawnova: checkout, records and sealed receipts for any business that sells in chat (shops, food, digital, provisions, services, stays). The Seal proves a payment happened. Tagline: "Every sale, proven."

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript. Read `node_modules/next/dist/docs/` before writing Next code (see AGENTS.md).
- Plain CSS in `app/globals.css`. Tailwind is installed but not used. Keep it that way unless the whole file moves over.
- Fonts are self-hosted in `public/fonts` (Outfit for headings, Inter for text, including the latin-ext file because it carries the ₦ sign). Do not add Google Fonts links.
- Waitlist: `app/api/waitlist/route.ts` writes to Supabase. Needs `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and in Vercel.
- Site settings (WhatsApp number, email, socials, site URL) live in `app/site-config.ts`. Change them there, nowhere else.

## Brand rules (locked, do not redesign)
- Mark: the Daybreak. One Nova Red sun cut by a horizon that steps up once. Use `Mark` / `Logo` from `app/components/brand.tsx` or files in `public/brand`. Never redraw, recolour, stretch or add effects.
- Wordmark "dawnova" in Outfit 600, lowercase, the n in Nova Red. "Technologies" never goes in the logo.
- Colours: Daylight #FBF7F0 (page), Ink #0E1726 (text), Nova Red #F2415A (brand, primary buttons), Deep Nova #C21E3F (hover, red text on light), Dawn Gold #F5A524 (small highlights only), Proof Green #17803F (verified/paid states only).
- Proof Green means "confirmed". Do not use it for decoration.
- The tear-line perforation is a supporting pattern (dividers, receipt edges). Use it sparingly.

## Copy rules
- Plain, short sentences, the way a Lagos seller talks. No hype words (revolutionary, seamless, unlock, empower, game-changer), no em dashes, no emoji in headings.
- Audience: every business that sells in chat, never only one niche. Business types and their status (beta vs mid 2027) live in `app/components/BusinessTypes.tsx`.
- Prices: Free is 0.5% per checkout order, capped at ₦500 an order (no monthly cap: past about ₦1.5M a month Pro is cheaper, and Dawnova tells the seller); Pro is ₦7,500 a month (₦75,000 a year) with no Dawnova fee; the founding 100 get Pro free for the whole beta (until 31 May 2027) and a founding badge, then choose Free or Pro (no long-running discounts, never "for life"). Say "no monthly fee" or "there will always be a free plan", not "free forever". Pro removes "Powered by Dawnova" from the store page only; the Seal and receipts always carry Dawnova's name. Free: 90 days of sales reports; Pro: full history plus expenses and profit. A Business plan (about ₦20,000) comes later. Paystack's own fee is separate and must always be described as going to Paystack.
- Every statistic needs a named source on the page.
- Do not show fake testimonials, fake user counts or fake logos. The waitlist counter only appears after `showCounterAfter` sign-ups.
- The "What you get in March" section lists only what the March 2027 beta ships; move items from "Next" to "Ready" only when built.
- Add the CAC registration number to the "Who is behind Dawnova" facts only once it is issued; never a placeholder.
- The receipt checker is a demo. Keep the "Example only" note until real checks launch.

## Don'ts
- No stock illustrations, gradient blobs, glassmorphism or three-identical-card feature grids.
- No new dependencies without a reason written in the PR.
- Keep phone width working: grids use `minmax(0,1fr)`; test at 375px and in dark mode before shipping.
- Respect `prefers-reduced-motion` for every animation. The hero word rotation (`RotatingWord.tsx`) and scroll reveals (`.reveal`) already do.

## Commands
- `npm install`, then `npm run dev` (http://localhost:3000)
- `npm run build` must pass before pushing.
