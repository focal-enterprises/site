# Brief checklist

Every item from the owner's brief (first prompt), the plan approval (second message) and the design review (third message), one row each. Every pull request updates this file and links to it.

Status: **Done** (file and line, screenshot or CI step) · **Done (mockup only)** (in `design/directions/`, not on the site) · **Partial** · **Unproven in repo** (process claim, no artifact) · **Done** was re-checked by an independent audit on 2026-12-07; rows it could not prove were downgraded.

Old meaning of Done kept for reference: **Done** (where it lives) · **Next** (the pull request that adds it) · **Later** (when) · **N/A** (why it doesn't fit this site).
Pull requests: #1 groundwork (merged) · #2 design tooling, product record, this checklist, fixes · #3 home page directions (draft, not for merging) · Home · Plates · Steel hub · Contact + form · About/Privacy/404 · Phase 2 (other product pages, guides) · Launch.

Last updated: independent audit, 2026-12-07 (28 rows downgraded; 12 rows added in section 16).

## 1. How we work

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 1.1 | Research products and lists first, plan, to-confirm list, questions | Done | Plan (2026-12-07): products, to-confirm list, questions; kept in the private project record |
| 1.2 | Wait for OK before building | Unproven in repo | Process. Evidence is your approval message and the order of PRs, not a repo file |
| 1.3 | Build page by page; preview or screenshots before moving on | Done | Each PR carries phone and desktop screenshots (CI artifact `page-checks`) |
| 1.4 | Check against SEO checklist, UI polish rules and motion rules before "done" | Partial | This file exists, but it was written in one commit (79b7768); PR #3 did not update it. Fixed from now on: each PR must touch it |
| 1.5 | Opus for main work; Sonnet subagents for medium jobs; Haiku for small ones; parallel; summaries back | Unproven in repo | No subagent log or model name is committed. Evidence is the session history only |
| 1.6 | GoDaddy read-only; exact DNS records; wait for yes; never transfer/renew/cancel/change contacts | Done | `docs/launch.md`; a teammate makes the changes |
| 1.7 | Only `focal-enterprises/website`; branch + PR; `main` protected | Partial | Branch + PR shown by merge commit 3ba9ef9. `main` is protected by a GitHub ruleset ("protect main": no deletion, no force-push, PR required, no bypass; required status checks are not set). "Never opened steel_kit/focal_custom" is a claim with no artifact |
| 1.8 | No secrets in git; hosting secret settings | Done | `.gitignore`, `.env.example`, Wrangler secrets in the form PR |
| 1.9 | No real customer data anywhere | Done | Test enquiries use test details only |
| 1.10 | Ask before anything that costs money, goes live or can't be undone | Done | PR #1 merge was left to you |
| 1.11 | Panel of reviewer agents opens the BIS and Google source for every dated fact before the site cites it | Unproven in repo | Process. Nothing on the site cites a dated fact yet. Becomes a gate in each PR: list the facts and the primary source opened for each |
| 1.12 | `docs/brief-checklist.md`, updated and linked in every PR | Done | This file |

## 2. Pages

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 2.1 | Home: one-line summary, the product groups, WhatsApp / Call / Enquire / Directions | Next | Home PR. Directions button needs the godown Maps pin from the owner |
| 2.2 | Steel plates page: standards, grades, thickness/size, brands, TCs | Next | Plates PR (`/steel/ms-plates/`) |
| 2.3 | Tools and welding electrodes page | Later | Phase 2: split into Cutting tools, Measuring tools and Welding pages |
| 2.4 | Oils page | Later | Phase 2: `/tools/oils-lubricants/` |
| 2.5 | About: who, since when, godown, area served | Next | About PR, needs owner's answers and photos |
| 2.6 | Contact: address, hours, Call, WhatsApp, Maps link, enquiry form | Next | Contact + form PR |
| 2.7 | Privacy: what the form collects and where it goes | Next | About/Privacy/404 PR |
| 2.8 | 404 with a link home | Done | `src/pages/404.astro` (#1) |
| 2.9 | Same footer everywhere: name, address, phone, WhatsApp, Call, Enquire | Partial | `Footer.astro:15-45`: name, address, phones, WhatsApp, Call. Enquire is hidden until Contact is live (`nav.ts`). Enquire: Next (Contact PR) |
| 2.10 | Phone bottom bar with the three buttons | Partial | `ActionBar.astro:10-12`: WhatsApp and Call only today. Third button: Next (Contact PR) |
| 2.11 | Wider site map from the owner's flyers (two hubs, one page per family) | Later | Phase 2, as the owner answers the 32 items |

## 3. Enquiry form

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 3.1 | Reaches the sales e-mail | Next | Contact + form PR: Worker sends one plain-text e-mail |
| 3.2 | Reaches the business's app | Next | By e-mail: ERPNext reads the inbox (decision 2). The site never calls ERPNext |
| 3.3 | Name and phone required | Next | Contact + form PR |
| 3.4 | Company, e-mail optional | Next | Contact + form PR |
| 3.5 | Product, size/thickness, grade, quantity | Next | Contact + form PR |
| 3.6 | Delivery city, message | Next | Contact + form PR |
| 3.7 | Thank-you with WhatsApp and Call | Next | Contact + form PR |
| 3.8 | One field per line, Reply-To = buyer | Next | Contact + form PR |
| 3.9 | "Enquiry sent" only when the mail is accepted; on failure keep details on screen and offer WhatsApp | Next | Contact + form PR |
| 3.10 | Consent notice beside the form: what and why, withdraw/delete, complain to the Data Protection Board | Next | Contact + form PR; wording checked against the DPDP Act and Rules |
| 3.11 | Marketing tick box unticked by default | Next | Contact + form PR |
| 3.12 | Turnstile, honeypot, idempotency key | Next | Contact + form PR |
| 3.13 | Hide `sales@` until the mailbox exists | Done | `emailLive: false` in `business.json` (#2); footer and schema omit it |

## 4. Products

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 4.1 | Owner's list is the source of truth | Done | `PRODUCT.md`, plan doc |
| 4.2 | Gaps filled by research from primary sources (BIS, mills, catalogues) | Unproven in repo | Evidence is the plan doc, not committed |
| 4.3 | Check for updates and report changes | Unproven in repo | Only the Jindal rename is in the repo (`PRODUCT.md`). IS 2062:2025 and the QCO appear nowhere in the repo yet |
| 4.4 | Never add a product as stocked on our own; separate to-confirm list | Done | 32 items in the plan doc; mockups mark samples visibly |
| 4.5 | Correct technical names, the way buyers search | Next | No product page exists. Technical names appear only in the mockups. Lands in the Plates PR |
| 4.6 | Section on mill test certificates and BIS traceability on the plates page | Next | Plates PR |

## 5. SEO tools and off-site

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 5.1 | Google Search Console MCP | Later | Launch: AminForou/mcp-gsc with OAuth on the business's account |
| 5.2 | Open-source Semrush/Ahrefs alternative | Later | Launch: SerpBear (rank tracking), Unlighthouse/Lighthouse CI (audit, already in CI), plus free Ahrefs Webmaster Tools and Keyword Planner |
| 5.3 | GEO optimiser skill | Later | Launch: claude-seo as a read-only checklist, not a source of truth |
| 5.4 | Directories: IndiaMART, Justdial, TradeIndia, Google Business Profile; identical details | Later | Launch: copied word for word from `business.json` |
| 5.5 | Search Console regex for conversational queries (three filters) | Later | After launch, once data exists |
| 5.6 | Check whether AI Overviews are reported separately | Unproven in repo | A factual result with no source link in the repo. Next: add the Google source link in `docs/launch.md` |
| 5.7 | Explain what the regex can and can't prove; anonymised queries hidden | Unproven in repo | The three regex filters are not stored in the repo. Next: add them to `docs/launch.md` |
| 5.8 | No parasite SEO; current site reputation policy explained | Unproven in repo | Evidence is the plan doc, not committed |
| 5.9 | IndiaMART/TradeIndia/Justdial full catalogue with photos | Later | After launch, when photos exist |
| 5.10 | Google Business Profile; LinkedIn page | Later | Launch |
| 5.11 | YouTube Shorts (godown, sizes, reading a TC) | Later | After launch; owner's time |
| 5.12 | Real answers on Quora and Reddit | Later | After launch; owner's time |
| 5.13 | Mill/brand dealer listings | Later | Only where the owner confirms dealer status |
| 5.14 | GBP chat WhatsApp only, no SMS; no wrong landline; no wa.me in the website field | Later | Launch, in `docs/launch.md` |

## 6. SEO checklist

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 6.1 | sitemap.xml | Partial | Configured (`astro.config.mjs:56-60`) but every current page is excluded, so no sitemap is built today (build warns "No pages found"). `robots.txt` points at a 404 until the Home PR |
| 6.2 | robots.txt | Done | `public/robots.txt` (#1) |
| 6.3 | No stray noindex | Done | `scripts/check-seo.mjs` fails on unexpected noindex (#1) |
| 6.4 | Canonical tags | Done | `Base.astro`; checked by `check-seo.mjs` |
| 6.5 | Unique title and description per page | Done | `check-seo.mjs` checks uniqueness |
| 6.6 | One h1, proper heading order | Done | `check-seo.mjs:49` (one h1). Heading order: Lighthouse accessibility = 1 (`lighthouserc.json:20`). Axe in `pages.spec.ts:70` does NOT run `heading-order` (best-practice tag only); the old cite was wrong |
| 6.7 | Alt text on every image | Done | `check-seo.mjs`; logo is decorative beside the name |
| 6.8 | Schema markup | Done | `LocalBusiness` + `Organization` (#1); `BreadcrumbList` per page |
| 6.9 | Internal links; fix broken links | Done | Nav only links live pages; `linkinator` in CI |
| 6.10 | Compressed images | Next | Home PR: AVIF/WebP pipeline as soon as photos come |
| 6.11 | Good Core Web Vitals | Done | Lighthouse in CI: LCP ≤ 2 s, CLS ≤ 0.02, TBT ≤ 100 ms budgets |
| 6.12 | Works on mobile | Done | Playwright at 360 px; no horizontal overflow test |
| 6.13 | HTTPS everywhere | Done | HSTS header (#1); "Always Use HTTPS" at launch |
| 6.14 | Clean URL slugs | Done | Directory format, trailing slash (#1) |
| 6.15 | OG image | Next | Home PR: generated per page at build time |
| 6.16 | Verified Search Console; sitemap submitted | Later | Launch |
| 6.17 | llms.txt | N/A at launch | Your decision: skipped; Google says Search doesn't use it |
| 6.18 | Static HTML, no JS needed to read pages | Done | Astro static output (#1) |
| 6.19 | robots.txt doesn't block Googlebot; decide on AI crawlers | Done | All crawlers allowed, training included (#1) |
| 6.20 | Cloudflare AI-bot blocking off | Later | Launch: AI Crawler and Agent access policies on "Allow" |
| 6.21 | No redirect chains; one hop | Later | Launch: Cloudflare redirect rule from http and the bare domain to `https://www` |
| 6.22 | `_redirects` for the old site's URLs | Next | Home PR. The old site is one page at `/`, so the file starts nearly empty; anything the old host served gets mapped then |
| 6.23 | Fix every 404 | Done | 404 page (#1); link checker in CI |
| 6.24 | Breadcrumbs, visible and in schema | Done | `Breadcrumbs.astro` (#1) |
| 6.25 | No orphan pages | Done | Nav only lists live pages; every page reachable from nav or hub |
| 6.26 | No CLS; under 2 s on mobile | Done | Fallback-font metrics, fixed image sizes, Lighthouse budgets |
| 6.27 | Descriptive image file names, no text baked in, WebP/AVIF | Next | Home PR image pipeline |
| 6.28 | FAQ section with FAQ schema (rich results check) | Next | Plates PR: FAQ content kept; rich results ended 7 May 2026, markup optional |
| 6.29 | Original content checked by a person | Later | Each content PR is reviewed by the owner |
| 6.30 | About page with owner, years, godown, real photos | Next | About PR |
| 6.31 | Relevant backlinks only; never buy links | Later | After launch |
| 6.32 | GBP kept active; easy way to ask for reviews | Later | Launch: review link and a QR card |
| 6.33 | Bing Webmaster Tools and IndexNow | Later | Launch: IndexNow key file and ping on deploy |
| 6.34 | Cookie-free analytics | Later | Launch: Cloudflare Web Analytics beacon (CSP already allows it) |
| 6.35 | Favicon, manifest, theme colour | Done | #1, owner's logo |
| 6.36 | Security headers | Done | `public/_headers` + CSP meta (#1) |
| 6.37 | One canonical host | Done | `www` in config; redirect at launch |
| 6.38 | Image sitemap | Later | Launch, once real photos exist |
| 6.39 | Buyer-question guides | Later | Phase 2 |
| 6.40 | Uptime monitoring; regular broken-link check | Later | Launch |
| 6.41 | Fix indexing errors in the Pages report | Later | After launch, monthly |
| 6.42 | No keyword cannibalisation | Unproven in repo | No keyword map in the repo. Next: add it to the private plan |
| 6.43 | Titles ≤ 60, descriptions 150–160 | Partial | The check enforces 120–160 (`check-seo.mjs:48`), not 150–160. Next: tighten the check |
| 6.44 | Merge thin pages with a 301 | Later | Phase 2, if a family stays thin (rails) |
| 6.45 | Match intent; long-tail local first | Next | Every page's main phrase in the plan |

## 7. Front-end stack

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 7.1 | Framework | Done | Astro 7.4 static (#1) |
| 7.2 | Hosting | Done | Cloudflare Workers static assets (`wrangler.jsonc`) |
| 7.3 | Image handling | Next | Home PR: `astro:assets`, AVIF + WebP, build-time placeholders |
| 7.4 | Low latency, fast on a cheap phone on 4G | Done | Lighthouse on simulated Slow 4G; real-phone test before launch |
| 7.5 | Font loading | Done | Self-hosted, subset, preload, metric-matched fallbacks (#1) |
| 7.6 | Smooth scrolling | Done | Native scrolling only; no scroll hijack |
| 7.7 | Smooth animation | Next | Home PR: transform/opacity/clip-path only, interruptible |
| 7.8 | Speculation Rules prefetch | Next | Home PR: `Speculation-Rules` header pointing to a JSON file (no inline script, so the CSP stays strict), "moderate" eagerness |
| 7.9 | Test on a real cheap Android phone and throttled Slow 4G | Later | Before Phase 1 goes live (`docs/launch.md`); Slow 4G already in CI |

## 8. UX laws

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 8.1 | Fitts's law | Done | 48 px targets, action bar in the thumb zone (#1) |
| 8.2 | Hick's law | Next | Four items exist in `nav.ts` but none is live and phones have no menu. Lands in the Home PR |
| 8.3 | Doherty threshold | Next | Home PR: press state within 100 ms, prefetch for page loads |
| 8.4 | Miller's law | Next | Hub and product lists grouped in sets of ~7 |
| 8.5 | Postel's law | Next | Contact + form PR: phone with spaces, dashes or +91; "12mm" or "12 mm" |
| 8.6 | Jakob's law | Next | Header is logo-only until the nav is live. Lands in the Home PR (phone menu + nav) |
| 8.7 | Frequency of use: the more used, the less it animates | Done | Action bar has press state only (#1) |

## 9. The 12 animation principles

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 9.1 | Squash and stretch | Next | Contact + form PR: WhatsApp tick-box knob stretches as it slides |
| 9.2 | Anticipation | Next | Contact + form PR: Send button dips before it sends |
| 9.3 | Staging | Next | Home PR: one focus per screen; the rest dimmed or quiet |
| 9.4 | Pose to pose | Next | Contact + form PR: Enquire button → open form as two defined states |
| 9.5 | Follow-through | Next | Contact + form PR: container first, fields follow |
| 9.6 | Slow in, slow out | Done | Easing tokens; no linear motion (#1) |
| 9.7 | Arcs | Next | Contact + form PR: the Enquire morph moves along a curve |
| 9.8 | Secondary action | Next | Home PR: hub card photo scales slightly while the title moves |
| 9.9 | Snappy timing | Done | Duration tokens 100–300 ms (#1) |
| 9.10 | Exaggerated feedback | Next | Contact + form PR: the "Enquiry sent" moment, the only exaggerated one |
| 9.11 | Solid drawing (3D) | N/A | No 3D or illustrated objects on this site; photos carry the material |
| 9.12 | Overall appeal | Next | Home PR, judged in each critique |

## 10. Motion timing rules

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 10.1 | Stagger ~50 ms | Next | Home PR: spec table rows and hub chips; token exists (#1) |
| 10.2 | Dropdowns/menus 150–250 ms | Next | Home PR: phone menu, 200 ms in |
| 10.3 | Exits shorter than entrances | Next | Home PR: menu 200 in / 150 out |
| 10.4 | Popovers from scale 0.95 with fade | Next | Home PR (phone menu panel); Contact (tooltips) |
| 10.5 | Ease-out for entering; ease-in-out for moving; never linear | Done | Tokens (#1) |
| 10.6 | Squash and stretch on toggles | Next | Contact + form PR |
| 10.7 | Anticipation | Next | Contact + form PR |
| 10.8 | Follow-through | Next | Contact + form PR |
| 10.9 | Arcs | Next | Contact + form PR |
| 10.10 | No bounce on everyday UI | Done | No bounce easing anywhere |
| 10.11 | Pause to confirm success | Next | Contact + form PR |
| 10.12 | Expand the same element, don't swap | Next | Contact + form PR: Enquire grows into the form |
| 10.13 | Crossfade icons with blur | Next | Home PR: menu → close icon |
| 10.14 | Rubber band only on custom sliders | N/A | No custom sliders or carousels planned |
| 10.15 | Mask reveal for hero headline only | Next | Home PR (prototyped in the mockups) |
| 10.16 | Stage the focus; dim the rest | Next | Home PR |
| 10.17 | Frequency of use | Done | See 8.7 |
| 10.18 | Respect reduced motion: keep fades, drop movement | Done | `base.css` (#1) |
| 10.19 | Page transitions ≤ 150 ms crossfade, only without reduced motion | Done | `base.css`, 140 ms (#1) |

## 11. Design skills and tools

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 11.1 | Anthropic frontend-design | Done (self-reported) | Account-level skill (`/mnt/skills/public/frontend-design`), not vendored, no version recorded. Used for the three directions; no output committed |
| 11.2 | Taste | N/A | Read and vetted. Its core deals fonts and palettes from a bundled library, which conflicts with the owner-pinned type and direction. Its screenshot gate is covered by Playwright and Impeccable |
| 11.3 | Vercel web-design-guidelines | Done | Vendored in `.claude/skills/` (#2); audit run on each direction (#3); runs before each page is done |
| 11.4 | awesome-design-md (DESIGN.md collection) | Next | Format only. DESIGN.md follows the official spec (`google-labs-code/design.md`), which Impeccable `document` writes. No brand file is copied. Written after the Home build (Home PR). Optional lint with pinned `@google/design.md@0.4.1`: only with your OK |
| 11.5 | Image to code | N/A | We design in code from real photos; there are no comps to convert |
| 11.6 | Playwright CLI for agents | Done | `@playwright/cli` 0.1.25 in `package.json:31`, exact version, no install scripts; `playwright-cli --version` prints 0.1.25. Publisher: Microsoft (npm maintainers, repo microsoft/playwright-cli) |
| 11.7 | UI/UX Pro Max | Next | Not vendored. Read and vetted 2026-12-07 (MIT, commit `10c9400`, scripts have no network or exec calls). Used from a temporary clone outside the repo as a second opinion on palettes and type pairings once the direction is set; the Home PR says what was taken or why not |
| 11.8 | Impeccable | Partial | Vendored with init (`PRODUCT.md`) and the detector. The detector in CI is report-only (`ci.yml:36-38`). shape/critique are self-reported in `design/directions/README.md`. bolder, typeset, polish: Next (Home PR) |
| 11.9 | Apple design guidelines skill | Done | Found: `apple-design` in emilkowalski/skills `f2a50de`, now at `.claude/skills/apple-design/`. Checked against Apple's HIG in `docs/apple-hig-check.md`. Applied on the Home PR: rows 11.17 to 11.24 |
| 11.10 | Emil Kowalski motion skills | Next | Vendored (#2). `animate`, `choreograph`, `animation-performance` and `improve-animations` on the Home motion. You run `/review-animations` after the Home motion is built (I will say when) |
| 11.11 | make-interfaces-feel-better | Next | Vendored (#2); used in the polish pass of each page from the Home PR |
| 11.12 | Google Chrome modern-web-guidance: legacy scan | Done | CI (#1) |
| 11.13 | modern-web-guidance used for guidance while building | Next | Vendored skill, pinned, telemetry off (#2); searched for each component from the Home PR |
| 11.14 | DESIGN.md in the repo root | Next | After you choose a direction; written from the built world, as Impeccable requires |
| 11.15 | Proof in each PR: Impeccable critique, slop-detector output, Vercel findings and what changed | Unproven in repo | PR descriptions are not in the repo. `design/directions/README.md` holds part of it |
| 11.16 | Attention check with UMSI++ (local, free) | Next | Home, MS plates and Contact screenshots; Orion skipped |
| 11.17 | Apple: deference (content first; header and bar stay light) | Next | Home PR: header, phone bar (`ActionBar.astro`) |
| 11.18 | Apple: concentricity | Next | Home PR: hub cards, chips, enquiry block use `.concentric` (see 13.13) |
| 11.19 | Apple: motion purposeful, brief, cancellable, optional | Next | Home PR: hero wipe once, menu, press; no motion on frequent actions; reduced motion = fades only |
| 11.20 | Apple: spacing around controls (about 12 pt bezelled, 24 pt plain) | Next | Home PR: phone bar, footer links, table links |
| 11.21 | Apple: type hierarchy from weight, size, colour; few typefaces | Next | Home PR: display face + Plex + Plex Mono, no light weights |
| 11.22 | Apple: 44 pt targets (48 px token) and hit slop | Next | Home PR (see 16.14) |
| 11.23 | Apple.com as reference: one message per section | Next | Home PR: each home section carries one message |
| 11.24 | Apple.com as reference: photo-led storytelling | Next | Home PR: real or marked-placeholder photos lead each section |
| 11.25 | Apple skill parts that do not fit a brochure site (springs, momentum, rubber-banding, drag, haptics) | N/A | The site has no drag, sheets or flicks; see `docs/apple-hig-check.md` |
| 11.26 | Unlighthouse | Done | `unlighthouse` 0.20.0 in `package.json:36`, exact version, no install scripts. Run before launch |
| 11.27 | SiteOne Crawler | Later | Before launch (your decision); pinned version chosen then |
| 11.28 | UMSI++ in an isolated Python environment outside the repo, no model weights committed | Next | Download size reported to you first; then Home, MS plates, Contact screenshots |
| 11.29 | GEO skills used as a read-only checklist | Later | SEO pass before launch. Candidate: `geo-fundamentals` (declares read-only tools) plus Google's own AI-search guidance. Nothing installed |
| 11.30 | Always exact package name and pinned version | Done | `.claude/skills/README.md` rule; `package.json` pins; the stray `npx lighthouse-ci` was removed |
| 11.31 | `/review-animations` and `/learn-taste` run by you | Next | I ask you after the Home motion is built (review-animations on the Home motion files) and after your Home screenshot feedback (learn-taste) |

## 12. Visual direction (third message)

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 12.1 | Three home directions as static mockups, phone and desktop | Done | `design/directions/` (#3, draft) |
| 12.2 | "Steel you can feel"; serious stockist | Next | Chosen direction, Home PR |
| 12.3 | Full-width photo hero with bold headline; marked placeholders at the right size and crop | Done (mockup only) | Mockups; same component in Home PR |
| 12.4 | Display face with character; Plex body; Plex Mono for sizes and grades | Done (mockup only) | Big Shoulders (A), Archivo (B), Sofia Sans Extra Condensed (C) |
| 12.5 | Much bigger headline-to-body jump | Done (mockup only) | Mockups: 6–10 rem headlines vs 1.0625 rem body |
| 12.6 | Light sections alternate with a dark graphite one | Done (mockup only) | All three mockups |
| 12.7 | Orange used boldly in a few places | Done (mockup only) | Enquiry wall (A, C), proof band (B) |
| 12.8 | Thin ruled lines and a visible grid | Done (mockup only) | Strongest in B; proof strips and tables in A and C |
| 12.9 | Grade and thickness chips in mono | Done (mockup only) | Hub cards in all three |
| 12.10 | Spec-sheet card per product group | Next | Steel hub and Tools hub PRs. The reviewers flagged this as thin on the home page |
| 12.11 | Mills and brands as text, no logos | Done (mockup only) | All three mockups |
| 12.12 | Home sections: hero, proof strip, two hub image cards, spec table, why buy here, enquiry block, footer | Done (mockup only) | All three mockups |
| 12.13 | Motion: hero mask wipe once, stagger, press states | Done (wipe, press) / Next (stagger) | Mockups; Home PR |
| 12.14 | Hit slop larger than the visible button on the bar and links | Next | Home PR: invisible pseudo-element hit areas on small links |
| 12.15 | Phone action bar doesn't cover content | Done | Body padding = bar + safe area (#2); Playwright test |
| 12.16 | Type specimen labels on their own line | Done | `styleguide.astro` (#2) |
| 12.17 | Footer phones stacked on mobile | Done | `Footer.astro` (#2) |

## 13. UI polish rules

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 13.1 | Drop redundant labels | Next | Every page's critique |
| 13.2 | Italicise one key word in headline | N/A (dropped by decision) | Your decision in the second message |
| 13.3 | Monospace only where needed | Done | Grades, sizes and quantities only |
| 13.4 | Use a design system | Next | Tokens (#1); DESIGN.md after the direction is chosen |
| 13.5 | Show the actual product | Later | Owner's photos; placeholders are marked until then |
| 13.6 | Make the main feature bigger | Done (mockup only) | Mockups: hero and hub cards |
| 13.7 | Work with spacing | Done | Spacing tokens; detector checks cramped padding |
| 13.8 | Specific, not generic, headline | Done (mockup only) | Mockups name the product, the place and the standard |
| 13.9 | CTA stands out | Done | WhatsApp in orange everywhere |
| 13.10 | One accent colour | Done | Flyer orange |
| 13.11 | Consistent icons | Done | One 24 px, 1.75-stroke set (`Icon.astro`) |
| 13.12 | Remove unnecessary decoration | Unproven in repo | Rendered-page scan: 0 findings. File-mode scan: 10 findings (9 cramped-padding heuristics, 1 contrast on a photo placeholder; likely false positives). Only the README claims it |
| 13.13 | Concentric corners | Partial | Tool and demo only (`base.css:167-183`, `/styleguide/`). No shipped component uses it yet: Next (Home PR) |
| 13.14 | Inner = outer − border − padding | Done | `base.css`, `radius.ts` |
| 13.15 | Count the border | Done | `--outer-bw` in the formula |
| 13.16 | Never below half the outer radius | Done | `max(…, r/2)` |
| 13.17 | Ease back to own radius as padding grows | Partial | `radius.ts:22-25` blends gradually, but CSS is a manual `data-roomy` switch (`base.css:181-183`) |
| 13.18 | Built as a CSS variable or function | Done | CSS custom properties + TS helper |
| 13.19 | Research CSS `corner-shape` | Unproven in repo | Research is in the plan doc, not committed. The decision (no squircles) is yours |
| 13.20 | Improve text contrast | Done | WCAG AA check in CI (#1); detector contrast rule (#3) |
| 13.21 | Balanced headline wrapping | Done | `text-wrap: balance` / `pretty` |
| 13.22 | Optical alignment | Next | Home PR polish pass (icons in buttons, punctuation hang) |
| 13.23 | Tabular numbers | Done | `font-variant-numeric: tabular-nums` site-wide |
| 13.24 | Loading states | Next | Contact + form PR (the only thing that loads) |
| 13.25 | Animate feedback only where it helps | Partial | Press state is real (`ContactActions.astro:60-62`). "Form sent" is Next (Contact PR) |
| 13.26 | Delete filler badges | Done | None used; "owner to confirm" flags are deliberate and temporary |

## 14. Interaction details

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 14.1 | Pre-rendering (static pages) | Done | Astro static (#1) |
| 14.2 | Image placeholders, build time only | Next | Home PR |
| 14.3 | Skeleton loaders | N/A | Nothing on a static page loads late |
| 14.4 | View transitions | Done | 140 ms crossfade (#1) |
| 14.5 | Interruptible animations | Next | Home PR: CSS transitions, not timelines |
| 14.6 | Hit slop | Next | See 12.14 |
| 14.7 | Safe-area insets | Done | Action bar (#1) |
| 14.8 | Continuous (squircle) corners | N/A | Your decision: plain radii |
| 14.9 | Safe triangle for dropdowns | N/A | No dropdown menus |
| 14.10 | Idempotency key on the form | Next | Contact + form PR |
| 14.11 | Optimistic updates | N/A | "Sent" only after the mail is accepted |
| 14.12 | Stale-while-revalidate | N/A | No client-side data |
| 14.13 | Command menu and shortcut hints | N/A | Eight-page marketing site; nothing to command |
| 14.14 | Undo toasts | N/A | Nothing to undo |
| 14.15 | Swipe-to-dismiss sheets | N/A | No sheets |
| 14.16 | Predictive back | N/A | Native browser back is used |
| 14.17 | One-time-code autofill | N/A | No phone OTP |

## 15. Launch and accounts

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 15.1 | Domain, Cloudflare and GitHub under the business, 2FA, registrar lock | Later | Launch (`docs/launch.md`) |
| 15.2 | Exact DNS records for the teammate; renewal date check | Later | Launch |
| 15.3 | SPF and DKIM for the mailbox | Later | Once the provider is named |
| 15.4 | DMARC | Later | Your decision: only once `admin@` exists, then `p=none` with reports there |
| 15.5 | Cloudflare Web Analytics on | Later | Launch |

## 16. Rows added by the independent audit (2026-12-07)

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 16.1 | No online selling, no prices on the site | Done | No cart, price or "buy" anywhere in `src/`; copy rule in `PRODUCT.md` |
| 16.2 | Plain Indian English | Next | Applies to every page's copy; checked in each PR |
| 16.3 | Barnacle SEO: research which listings rank locally and get cited in AI answers, and how to link them to the site | Later | Launch (`docs/launch.md`) |
| 16.4 | Placeholders until the owner gives details | Done | `src/data/business.json` (null = waiting); marked placeholders in the mockups |
| 16.5 | Mobile-first: customers mostly on phones, call/WhatsApp first | Done | Phone action bar (`ActionBar.astro`), 360 px tests |
| 16.6 | WhatsApp links pre-filled per page | Done | `src/lib/business.ts:63-69`, `ContactActions.astro:15`, `tests/pages.spec.ts:97-107` |
| 16.7 | AM/NS IS 2062 Part 2 licence date checked at the primary source (10 July 2026) | Later | Plates PR, with the source link |
| 16.8 | Orion researched (real, price, screenshots only); skipped by decision | Done | Skipped; UMSI++ used instead (not set up yet) |
| 16.9 | Phase 1 scope and the Phase 2 pages after the 32 answers | Done | Plan doc; Phase 1 PR order in this file's header |
| 16.10 | Sales inbox on a proper mailbox; provider unknown | Later | Needs your answer; form PR |
| 16.11 | Drop retry and two-leg delivery: one e-mail only | Next | Contact PR |
| 16.12 | Tokens and style guide updated to the chosen direction | Next | Home PR |
| 16.13 | Impeccable bolder, typeset, polish | Next | Home PR |
| 16.14 | Hit slop on the phone bar and small links | Next | Home PR (not in any mockup yet) |
| 16.15 | Directions button (needs the godown Maps pin) | Next | Home PR; not in any mockup |
| 16.16 | Reduced-motion CSS keeps fades (`base.css:204` currently removes keyframe fades too) | Next | Defect found by the audit; fix in the Home PR with a reduced-motion test |
| 16.17 | modern-web-guidance guides applied in the Home PR; PR description names each guide and the file it shaped | Next | Home PR. Guides: `cross-document-transitions`, `consistent-cross-document-transitions`, `improve-next-page-load-performance`, `optimize-image-priority`, `visually-stable-font-fallbacks`, `optimize-preload-priority`, `form-factor-adaptation`, `accessibility`, `natural-interactions`, `dialog`, `animate-to-from-top-layer`, `navigation-drawer`. Forms guides (`forms`, `autofill-address-form`): Contact PR |
| 16.18 | Slop detector scans rendered pages in CI and is blocking | Next | Home PR. Local rendered scan found 0 issues; file-mode scan finds 10 (mostly heuristics), so CI must use the rendered mode |
| 16.19 | Contrast warning in direction C fixed in the real page | Next | Home PR (photo-placeholder text colour) |
| 16.20 | One accent colour only (no second accent) | Next | Home PR |
| 16.21 | Spec table heading "Popular sizes and grades" | Next | Home PR |
| 16.22 | Mills not confirmed (Uttam) not counted or shown as supplied | Next | Home PR; proof strip counts only confirmed mills |
| 16.23 | Every unconfirmed mill, product or standard claim visibly flagged | Next | Home PR: `.tbc-flag` on each, not one table caption |
| 16.24 | Footer carries WhatsApp, Call and Enquire (Enquire hidden until Contact is live) | Next | Home PR |
| 16.25 | Home PR proof: full-page phone and desktop screenshots, a short screen recording of the motion, Impeccable bolder/typeset/polish output, Vercel audit, modern-web-guidance guides, UMSI++ result | Next | Home PR description |
| 16.26 | Required status check (CI) on `main` | Later | You set it in GitHub; I do not change settings or rulesets |
| 16.27 | Test inbox only, sales address hidden until the mailbox exists | Done | `business.json` `emailLive: false`; footer and schema hide it |
| 16.28 | Admin rights not used; only branches and pull requests | Done | Since 2026-12-07: PR #2 retargeted by `gh api` on pulls only |
