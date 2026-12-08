# The Rock Lutheran Church — Static Website

Modern, mobile-friendly static website for **The Rock Lutheran Church** (WELS mission congregation in Eau Claire, WI meeting at Cornerstone Lutheran High School).

Built with **Next.js 14 (Static Export)**, **React 18**, **Tailwind CSS**, and **TypeScript**.

## Pages
- `/` — Homepage (Hero, mission pillars, latest sermon player, campus info, upcoming events)
- `/plan-a-visit` — Visitor guide, FAQs, Google Maps, and zero-backend RSVP form
- `/messages` — Sermon audio archive, series filter, and study outlines
- `/devotions` — Daily Scripture readings and devotions
- `/notes` — Interactive Sunday fill-in-the-blank sermon notes (saved in browser)
- `/groups` — Small groups directory
- `/events` — Church calendar with Google Calendar links
- `/about` — Statement of faith (3 Solas), WELS affiliation, and Cornerstone LHS partnership
- `/give` — Giving overview

## Editing Content
All church details, sermons, devotions, events, and small groups live in `src/lib/data.ts`.

## Local Development
```bash
npm install
npm run dev
```

## Static Production Build
```bash
npm run build
```
Outputs the complete static site to `out/`.

## Hosting on Cloudflare Pages
1. Push this repository to GitHub.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select this repository.
3. Configure build settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. *(Optional)* Add environment variable `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree URL) for in-browser RSVP submissions; otherwise the form falls back to `mailto:hello@therockchurch.org`.
5. Click **Save and Deploy**. Every future `git push` automatically rebuilds and publishes with free HTTPS.
