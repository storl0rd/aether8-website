# Aether8 Website — Task Tracker

## Active Sprint: Product Landing Pages + Portfolio Update
**Kickoff: April 5, 2026**

### Business Model Context
All three products are tailored AI deployments — not SaaS tiers. Every client gets a unique instance.
Pricing is always "Contact for Pricing." CTAs are "Talk to Us" / "Request a Demo."
No tiered plans, no feature gates, no "Start Free Trial" language.

---

### Phase 1 — Infrastructure
- [x] Create `vercel.json` with host-based rewrites for 3 subdomains
- [x] Add CNAME DNS records in Cloudflare for all three subdomains (proxied, → aether8.ai)
- [x] Add Cloudflare Redirect Rules: pursuit/showwalker/scrnr subdomains → aether8.ai/[product]/ (301)
- Note: Vercel Hobby plan — using Cloudflare Redirect Rules instead of host-based rewrites

### Phase 2 — Main Site Products Section Update
- [x] Replace single Pursuit teaser card with 3-product grid (Pursuit, Showwalker, Scrnr)
- [x] Pursuit card: Live badge + 3 feature bullets + "Talk to Us →" CTA linking to pursuit.aether8.ai
- [x] Showwalker card: Early Access badge + 3 teased features + "Request Access →" CTA
- [x] Scrnr card: Early Access badge + 3 teased benefits + "Join Waitlist →" CTA
- [x] Verify responsive layout (1-col mobile, 3-col desktop)

### Phase 3 — Pursuit Landing Page (full)
- [x] Nav: logo + Features/How It Works links + "Talk to Us" CTA
- [x] Hero: gradient headline, tagline, CTA, Live badge
- [x] Features: 3 glass-cards (Research, Outreach Drafts, CRM Export)
- [x] How It Works: 3-step flow
- [x] Pricing: single card — "Every deployment is built for you" + "Talk to Us" CTA
- [x] Footer: cross-product links (legibility fixed: slate-400/slate-600)
- [x] SEO: title, description via Layout.astro props
- [x] Close CRM featured as named integration in CRM-Ready Output card tags

### Phase 4 — Showwalker Landing Page
- [x] Nav + Hero with Early Access badge (fixed: was incorrectly showing green "Live")
- [x] Problem block: 500+ exhibitors / ~2 days / 1 click stats
- [x] How It Works: 3-phase flow (Extract, Discover, Score & Route)
- [x] Features 2x2 grid (Custom Scoring, Contact Enrichment, One-Click CRM Push, Any Portal)
- [x] Deployment/pricing CTA block
- [x] Footer: cross-product links
- [x] SEO
- [x] Purple hover glow on glass-cards

### Phase 5 — Scrnr Landing Page (waitlist)
- [x] Nav + Hero with waitlist CTA + Early Access badge
- [x] Problem statement card (contact decay stats)
- [x] 3 teased benefits with "Coming Soon" pills
- [x] Waitlist CTA block
- [x] Footer: cross-product links
- [x] SEO
- [x] Emerald hover glow on glass-cards
- [x] Waitlist form: name + email + business_type + notes
- [x] API endpoint: `src/pages/api/waitlist.ts` — Resend-powered (internal + confirmation emails)
- [x] RESEND_API_KEY configured in Vercel environment variables
- [x] End-to-end form test verified live at aether8.ai/scrnr/

### Phase 6 — QA & Deploy
- [x] `npm run build` — zero errors, 4 pages compiled
- [x] Design pass: badge fix, footer legibility, product-colored hover glows, connector line positioning
- [x] Em-dash removal across all 4 pages
- [x] Tech reference scrub (no Playwright/Serper/Apollo/ZoomInfo in visible copy)
- [x] Push to main → Vercel auto-deploy triggered
- [x] Cloudflare DNS: 3 proxied CNAMEs added
- [x] Cloudflare Redirect Rules: 3 rules deployed (301)
- [x] Subdomain smoke test: scrnr.aether8.ai → aether8.ai/scrnr/ verified live
- [x] All mailto CTAs verified
- [x] Visual QA pass: Syne font, glass depth, grain, shimmer, reduced-motion, form polish

### Phase 7 — Visual QA Polish (April 6)
- [x] Syne display font applied to all h1/h2/h3 across all pages
- [x] `body::before` grain intensity bumped (0.015 → 0.025)
- [x] `.glass-card` deepened: stronger gradient, inset shadow, webkit-backdrop-filter
- [x] `@media (prefers-reduced-motion)` block added to global.css
- [x] `.cta-primary` shimmer class added to global.css
- [x] Hero + pricing CTAs on Pursuit/Showwalker/Scrnr get `cta-primary`
- [x] Services section + About section: `reveal` class added to index.astro
- [x] Scrnr form: select background fixed (no white flash), hover states, success card
- [x] Syne font link added to Layout.astro

---

## Deferred / Future

### Sales Enablement
- [ ] Build Pursuit vs B2BRocket battle card (1-page PDF for sales conversations)
- [ ] Build Pursuit vs Apollo/Clay battle card
- [ ] Create case study template for first client deployment
- [ ] Research and apply to Close CRM partner/marketplace program

### IP & Legal
- [ ] Engage patent counsel on Showwalker provisional patent filing
      Note: B2BRocket patent claim researched — no USPTO filings found, zero IP risk

### Local SEO — Google Rankings (London Ontario / Ontario Canada)
- [ ] Set up Google Business Profile (business.google.com) — category: IT Consultant + Business Management Consultant, service area: London ON + Ontario
- [ ] Add phone number to site footer and Organization schema (openingHours, telephone fields)
- [ ] Build /blog/ section into the site (index page + individual post layout)
- [ ] Write blog post 1: "What is AI consulting and does your Ontario business need it?" (target: ai consulting ontario, 1,200 words)
- [ ] Write blog post 2: "AI automation for small businesses in London, Ontario: a practical guide" (target: ai automation london ontario, 1,000 words)
- [ ] Write blog post 3: "Forward-deployed AI: why generic tools fail SMBs" (target: ai consulting for small business canada, 1,000 words)
- [ ] Write blog post 4: "How London Ontario businesses are using AI in 2026" (target: london ontario ai business, 800 words)
- [ ] Write blog post 5: "AI sales research for B2B teams: how Pursuit works" (target: ai sales research agent, 900 words)
- [ ] Submit to local citation directories: Yellow Pages Canada, Canada411, BBB Canada, Clutch.co, London Chamber of Commerce, Ontario Chamber of Commerce
- [ ] Get 5+ Google reviews from contacts/colleagues to enter map pack
- [ ] Add HowTo schema to 3-step process flows on Pursuit, Showwalker, Scrnr pages
- [ ] Add FAQ sections + FAQPage schema to product pages (4-6 Q&As each)
- [ ] Expand Pursuit page content to 700+ words (currently ~375 — below thin-page threshold)
  Note: Full SEO/GEO/AEO audit completed April 6, 2026 — report at tasks/seo-audit-aether8-ai-2026-04-06.pdf
  Realistic timeline: map pack eligible month 1, page 1 organic for London/Ontario terms by month 4-6

### Social Media Automation Framework
**Goal:** 2-3 qualified discovery calls/month from social within 90 days. 30 min/week human input after setup.

#### Phase 1 — Account Setup (Alex action required)
- [ ] LinkedIn personal profile: update headline, about, featured section, banner, vanity URL
- [ ] LinkedIn company page: complete all fields, add logo + banner, products tab, CTA button
- [ ] X/Twitter: create @aether8ai, write bio, pin intro tweet, add banner
- [ ] Buffer: free tier, connect LinkedIn personal + company + X/Twitter
- [ ] Shield: connect LinkedIn ($8/mo — analytics layer)

#### Phase 1 — Automation Stack (implementation)
- [x] Content brief template — tasks/social-media/content-brief-template.md
- [x] Content pillar library with example posts — tasks/social-media/content-pillars.md
- [x] LinkedIn DM sequence (3-step) — tasks/social-media/dm-sequence.md
- [x] Analytics tracker structure — tasks/social-media/analytics-tracker.md
- [x] n8n workflow spec — tasks/social-media/n8n-workflow.md
- [ ] n8n instance: deploy to Hetzner VPS or n8n Cloud ($20/mo)
- [ ] Wire n8n workflow: cron → Claude API → Google Doc output
- [ ] Buffer queue: confirm auto-scheduling fires for LinkedIn + X

#### Phase 2 — Growth (90 days out)
- [ ] TikTok: evaluate after Scrnr launch — "watch AI pre-screen leads" demo video
- [ ] YouTube: product walkthrough videos once first case study exists
- [ ] LinkedIn Newsletter: launch after 500+ followers
- [ ] Paid LinkedIn targeting: evaluate after organic baseline established

### Site Improvements
- [x] Open Graph images per product page — og-home/pursuit/showwalker/scrnr.png (1200×630, dark typographic, product accent glows)
- [x] Fix hero heading font — h1/h2/h3 switched from Syne → Inter for cleaner multi-line prose rendering
- [x] Fix gradient-text descender clipping (padding-bottom/margin-bottom offset on .gradient-text)
- [x] Fix hero h1 line-height (1.15 → 1.3)
- [x] Pursuit engagement pricing model — tasks/pursuit-engagement-pricing.md (3-phase, COGS math, B2BRocket comparison)
- [ ] Add analytics to product pages (Vercel Analytics or Plausible)
- [ ] Sitemap updates to include product page paths
- [ ] Social proof / testimonials sections (once first customers confirm)

### Product
- [ ] Pursuit app: onboarding/auth flow once client engaged
- [ ] Showwalker: upgrade from "Early Access" → "Live" when first client deployed
- [ ] Scrnr waitlist: upgrade from mailto fallback to Beehiiv/Typeform if volume warrants

### Phase 8 — Full Site Redesign (December 2026)
- [x] Design facelift: applied design-taste-frontend, Emil Kowalski, and impeccable skills
- [x] Font: switched Inter → Plus Jakarta Sans (body/UI), Syne retained for display headings
- [x] Hero: centered layout → asymmetric split grid (left content / right animated logo)
- [x] Hero copy: "AI Built for Your Business. Not Borrowed From Someone Else's."
- [x] Services: 3-card grid → 6-service bento grid (featured 2/3 card + stacked pair + 3-cell row)
- [x] New services added: Social Media Automation, Marketing & Lead Gen, AI Enablement & Training
- [x] Eyebrows reduced from ~6 → 1 (WHAT WE DO on services section)
- [x] Products: featured Pursuit horizontal card + Showwalker/Scrnr side-by-side
- [x] About/Why section: 4-stat horizontal strip + 2-col feature grid
- [x] Contact: simplified to "Let's build AI for your business."
- [x] Nav CTA: Contact → Talk to Us
- [x] Scroll event listener made passive
- [x] `min-h-[100dvh]` applied to hero (mobile viewport stability)
- [x] CSS animations: glass-card transitions specified (no `all`), prefers-reduced-motion coverage
- [x] Build verified: `npm run build` zero errors
- [x] Mobile layout verified: hero stacks correctly, logo below content, bento single-column

### Phase 9 — New Brand Identity + Full Site Rebuild (branch feature/brand-identity)
- [x] PRODUCT.md written (brand meaning: Aether = information universe, 8 = infinity; tagline binding)
- [x] Visual direction chosen: National Identity Program (Canadian modernism; white, ink, ultramarine #1f3fd1, 12-col grid, square corners)
- [x] Logo chosen: Over-Under (vector monoline 8 + hand-drawn AETHER caps) — public/brand/, favicon.svg, avatar PNG
- [x] Typeface: Archivo variable, self-hosted via @fontsource-variable/archivo (no Google Fonts request)
- [x] Shared components: SiteNav, SiteFooter, CloseCta, SampleTable, Logo, Mark, Arrow
- [x] Homepage rebuilt: hero with working "What should AI take off your plate?" mailto action, drawn 8 + tagline, services list, Discover/Deploy/Run, products spec sheet, principles
- [x] About, Pursuit, Showwalker, Scrnr rebuilt on the same system (Scrnr waitlist API unchanged)
- [x] OG images regenerated (rendered in headless Chrome, provenance embedded)
- [x] Removed unprovable claims: "0 Hallucinations" stat, "No hallucinations reaching customers"
- [x] Finish review verdict + DESIGN.md
- [x] Visual uplift: hero ultramarine field, mark as field device, grouped interactive services, sequence-line draw, table score bars
- [x] Signal Orange (#ff5a1f) added as fourth brand colour; dark mode via prefers-color-scheme
- [x] Ivory ground (#faf8f2) replaces white; warm mist and hairlines
- [x] Hero E: "Intelligence built for your [word]" kinetic poster with the 8 as live system (motion/mini, ~5 KB)
- [x] Warmer ivory #f4eee2; ivory replaces white on colour fields; headline sizes reduced ~15-20%
- [x] Taste Skill-style uplift: hero horizon gradient, product showcase rows with gradient panels, scroll-driven reveals
- [x] Hero 8 enlarged; data-stream comet (orange head, fading packet tail, ivory echo) travels the loop
- [ ] Regenerate LinkedIn banner/profile images with the new identity
- [ ] Remove old logo PNGs from public/ once nothing external links to them

---

## Review

### Session: April 6, 2026 — Sprint Complete + Waitlist Live + Visual QA

**Competitive intelligence (B2BRocket):**
- Full review completed: b2brocket.ai pricing, features, patent claim investigated
- Patent claim: no USPTO filings found — zero IP risk
- Showwalker identified as genuine white space — no direct competitor
- Full report saved to tasks/competitive-intelligence-b2brocket.md

**Waitlist backend:**
- `src/pages/api/waitlist.ts` — Resend-powered serverless endpoint
- Validates name/email/business_type (7 B2C categories)
- Sends internal notification to hello@aether8.ai + confirmation to submitter
- `output: 'static'` + `export const prerender = false` for hybrid serverless
- RESEND_API_KEY added to Vercel env, redeploy triggered, end-to-end verified live
- Fixed: @astrojs/vercel@10 incompatible with Astro 5 → pinned to @astrojs/vercel@8
- Fixed: select element white flash — explicit inline background-color applied

**Visual QA pass:**
- Typography: Syne (display) + Inter (body) applied globally
- Motion: reduced-motion media query blocks all reveals and fades
- Glass depth: stronger gradient + inset shadow + webkit-backdrop-filter
- Shimmer: .cta-primary ::after hover shimmer on all primary CTAs
- Reveal: 10 total elements across index.astro
- All changes verified live at aether8.ai and aether8.ai/scrnr/
- Final commit: e6025d7 — "Visual QA pass — typography, glass depth, motion, and polish"

**Infrastructure:**
- Vercel Hobby plan: host-based rewrites not used
- Routing: Cloudflare proxied CNAMEs + 3 Redirect Rules (301) → aether8.ai/[product]/
- scrnr.aether8.ai → aether8.ai/scrnr/ confirmed redirecting

### Session: April 6, 2026 — SEO Audit + About Page + Social Media Framework

**SEO/GEO/AEO audit:**
- Full audit completed on aether8.ai — SEO 6/10, GEO 5/10, AEO 3/10
- Report: tasks/seo-audit-aether8-ai-2026-04-06.pdf + .docx
- Critical fixes applied: sameAs populated (LinkedIn + GitHub), title trimmed, meta description trimmed, OG images added to all 4 pages
- h1/h2/h3 reverted from Syne → Inter (cleaner descenders, better multi-line rendering)
- gradient-text descender clipping fixed (padding-bottom/margin-bottom on .gradient-text)
- Local SEO strategy added to todo (GBP, citations, 5 blog articles)

**About page:**
- Built full /about/ page: founder story, 4-era timeline, 3 principles, 5-question FAQ section
- FAQPage JSON-LD schema added for AEO/featured snippet eligibility
- All body text text-[15px] leading-relaxed, zero em-dashes
- Nav on index.astro updated: ABOUT → /about/

**OG images:**
- 4 images generated (og-home, og-pursuit, og-showwalker, og-scrnr): 1200×630 dark typographic
- Python/Pillow generator script: tasks/gen_og.py
- ogImage prop wired into all 4 pages

**Pursuit engagement pricing:**
- Internal pricing model: tasks/pursuit-engagement-pricing.md
- 3-phase model (Discovery $1.5-2.5K, Deployment $4.5-25K, Retainer $1.8-6.5K/mo)
- COGS math + B2BRocket comparison included

**Social media automation framework:**
- Full plan: tasks/social-media/ directory
  - content-brief-template.md — Claude API prompt, pillar rotation, n8n variable mapping
  - content-pillars.md — 5 pillars with 3-4 worked example posts each
  - dm-sequence.md — 3-touch LinkedIn DM sequence with 3 variants per touch
  - analytics-tracker.md — Google Sheets structure, benchmarks, red flag signals
  - n8n-workflow.md — full node-by-node spec, code, deployment options
- Platform decision: LinkedIn primary, X secondary, TikTok deferred to Scrnr launch
- Stack: Claude API (haiku) + n8n + Buffer + Shield + Close CRM
- Target: 2-3 discovery calls/month from social by day 90
- Human input requirement: 30 min/week (Monday review only)
