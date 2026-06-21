# B Digital — Project Context for Claude Code

## What this project is
Full website + admin dashboard for **B Digital**, a solo digital agency run by **Brian Isaacs** in Windhoek, Namibia.
Services: Website Design, Paid Advertising, Branding & Logo Design.

## Contact details (used in the site)
- WhatsApp: +264 81 479 4693
- Email: brianisaacs533@gmail.com
- Location: Windhoek, Namibia

## Tech stack
- Vite + React + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- React Router DOM (routing)
- Supabase JS client (admin dashboard data)
- No other UI libraries — all styling is inline or via custom CSS classes in `src/index.css`

## Project structure
```
src/
  App.tsx                  — Routes: / (Home) and /admin (Admin dashboard)
  main.tsx                 — Entry point
  index.css                — Global styles + Tailwind v4 theme tokens
  components/
    Header.tsx             — Sticky nav, transparent → frosted on scroll, mobile drawer
    Hero.tsx               — Dark full-screen hero, headline + CTA + stats
    Services.tsx           — 3 service cards (Website, Ads, Branding)
    WhyMe.tsx              — Dark section, 4 reason cards
    Process.tsx            — 3-step process (We Talk → We Build → You Grow)
    Pricing.tsx            — 3 pricing plans (Starter N$1,500 / Growth N$3,500 / Full Stack N$5,500)
    FAQ.tsx                — Accordion, 6 questions, dark background
    Contact.tsx            — Contact form (mailto) + WhatsApp + Email links
    Footer.tsx             — Logo, nav links, social icons
    WhatsAppFab.tsx        — Floating WhatsApp button (appears after scrolling)
  hooks/
    useReveal.ts           — IntersectionObserver scroll-reveal hook
  pages/
    Home.tsx               — Assembles all components into the public site
    Admin.tsx              — Full admin dashboard (password-gated)
```

## Design tokens (defined in src/index.css @theme)
- Ink black: `#0C0B09`
- Amber brand: `#E8921A`
- Amber light: `#FFC85E`
- Cream: `#FFFDF9`
- Muted text: `#8B7B68`
- Fonts: Syne (headings, 700/800), Inter (body)

## Admin dashboard — /admin
- Password: `bdigital2024`
- 5 tabs: Today, All Leads, Hot Leads, Stats, Social Media
- Reads from Supabase tables: `leads`, `outreach_log`, `daily_stats`, `social_posts`
- WhatsApp queue: copy-paste messages for Brian to send manually
- Hot Leads: quick-action buttons to WhatsApp/email replied leads
- Social Media: posts created by automation agent, checkbox to mark as posted

## Environment variables needed
Create a `.env` file (never commit it) with:
```
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
```
Get these from: supabase.com → your project → Settings → API

For Vercel deployment, add the same two variables in:
Vercel → Project → Settings → Environment Variables → then redeploy.

## Deployment
- GitHub repo: https://github.com/uncleisaacs553-art/bdigital-site
- Hosting: Vercel (free tier, auto-deploys on every git push)
- SPA routing handled by `vercel.json`

To deploy changes:
```bash
git add .
git commit -m "describe what changed"
git push
```
Vercel auto-deploys within ~60 seconds.

## Automated lead generation system (separate from this site)
6 cloud routines running on claude.ai/code/routines:

| Routine | ID | Schedule (Windhoek) |
|---|---|---|
| Prospector | trig_0189kbiEevXmofLbgF1gUfNn | Weekdays 9am |
| Researcher | trig_01UeNCVfRQa1sSsHV2JibieQ | Weekdays 10am |
| Email Sender | trig_016wGbeT3FVXe3euCDub9gJn | Weekdays 11am |
| WhatsApp Queue | trig_01HBQ3d2UmnfJiyjxBHFtvqe | Weekdays 11am |
| Reply Checker | trig_01VzUxWEZyhMpnL8cqXqFAqD | Weekdays 3pm + 8pm |
| Social Media Creator | trig_01329MPwDLRAt43rCWjJAyDV | Tue/Thu/Sat 8am |

These routines use Supabase REST API directly (no MCP). All routine prompts need real Supabase credentials substituted in — see pending setup steps below.

## Supabase tables (already created in Lovable project)
- `leads` — business prospects with status, score, message drafts
- `outreach_log` — every email/WhatsApp sent
- `daily_stats` — daily summary counts
- `social_posts` — content from Social Media Creator routine

## Pending setup steps (Brian must do)
1. **Supabase credentials** — Go to supabase.com → project Settings → API → copy Project URL + anon key
   - Add to Vercel environment variables (so /admin dashboard works live)
   - Add to `C:\Users\brian\.claude\settings.json` (for local Claude Code sessions)
   - Update all 6 routine prompts at claude.ai/code/routines (replace placeholder URLs/keys)

2. **Resend.com** (free email sending) — Sign up at resend.com, get API key, update the Email Sender routine prompt

3. **Gmail credentials** (for local use) — Google Cloud Console → enable Gmail API → OAuth 2.0 Desktop → download JSON → save to `C:\Users\brian\.claude\gmail-credentials.json`

## Daily workflow (once everything is set up)
- **Morning (5 min):** Check /admin Today tab → copy WhatsApp messages → send from WhatsApp Business app
- **Afternoon (5 min):** Check Hot Leads tab → follow up personally with interested businesses
- Everything else runs automatically

## Pricing reference (for copy/quotes)
- Website only: from N$1,500 (Starter — 5 pages)
- Website + Branding: N$3,500 (Growth)
- Website + Branding + Ads: N$5,500 (Full Stack)
- Ads management only: from N$1,500/month
- Branding only: from N$1,200
