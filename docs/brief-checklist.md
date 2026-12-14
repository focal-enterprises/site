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
| 2.1 | Home: one-line summary, the product groups, WhatsApp / Call / Enquire / Directions | Done | Home: `src/pages/index.astro:52`; Enquire/WhatsApp/Call `src/components/ContactActions.astro:30`; Directions coded, hidden until the Maps pin (`src/components/Footer.astro:60`) |
| 2.2 | Steel plates page: standards, grades, thickness/size, brands, TCs | Next | Plates PR (`/steel/ms-plates/`) |
| 2.3 | Tools and welding electrodes page | Later | Phase 2: split into Cutting tools, Measuring tools and Welding pages |
| 2.4 | Oils page | Later | Phase 2: `/tools/oils-lubricants/` |
| 2.5 | About: who, since when, godown, area served | Next | About PR, needs owner's answers and photos |
| 2.6 | Contact: address, hours, Call, WhatsApp, Maps link, enquiry form | Next | Contact + form PR |
| 2.7 | Privacy: what the form collects and where it goes | Next | About/Privacy/404 PR |
| 2.8 | 404 with a link home | Done | `src/pages/404.astro` (#1) |
| 2.9 | Same footer everywhere: name, address, phone, WhatsApp, Call, Enquire | Done | `src/components/Footer.astro:37`: name, address, phones; WhatsApp in the closing line (`src/components/Footer.astro:41`) |
| 2.10 | Phone bottom bar with the three buttons | Done | `src/components/ActionBar.astro:17`: WhatsApp, Call, Enquire; test `tests/pages.spec.ts:100` |
| 2.11 | Wider site map from the owner's flyers (two hubs, one page per family) | Later | Hub tops built now (`src/pages/steel/index.astro:4`, `src/pages/tools/index.astro:7`, noindex); full hubs in their own PRs |

## 3. Enquiry form

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 3.1 | Reaches the sales e-mail | Next | Contact + form PR: Worker sends one plain-text e-mail |
| 3.2 | Reaches the business's app | Next | By e-mail: ERPNext reads the inbox (decision 2). The site never calls ERPNext |
| 3.3 | Name and phone required | Done | `src/components/EnquiryForm.astro:75` and `src/components/EnquiryForm.astro:86` required; rules `src/lib/enquiry.ts:66` |
| 3.4 | Company, e-mail optional | Next | Contact + form PR |
| 3.5 | Product, size/thickness, grade, quantity | Next | Contact + form PR |
| 3.6 | Delivery city, message | Next | Contact + form PR |
| 3.7 | Thank-you with WhatsApp and Call | Done | Thank-you with Call and WhatsApp: `src/components/EnquiryForm.astro:148` |
| 3.8 | One field per line, Reply-To = buyer | Done (format) | One field per line: `src/lib/enquiry.ts:94`. Reply-To is set when sending lands (Contact PR) |
| 3.9 | "Enquiry sent" only when the mail is accepted; on failure keep details on screen and offer WhatsApp | Done (client) | Sent only on `ok: true`; on failure the details stay and WhatsApp opens pre-filled (`src/scripts/site.ts:218`). Mail acceptance: Contact PR |
| 3.10 | Consent notice beside the form: what and why, withdraw/delete, complain to the Data Protection Board | Done | Consent notice beside the form: `src/components/EnquiryForm.astro:134`. Link to Privacy when that page ships |
| 3.11 | Marketing tick box unticked by default | Done | Unticked by default: `src/components/EnquiryForm.astro:120` |
| 3.12 | Turnstile, honeypot, idempotency key | Partial | Honeypot `src/components/EnquiryForm.astro:127`, idempotency key `src/scripts/site.ts:147` and `worker/index.ts:81`. Turnstile: Contact PR (needs keys) |
| 3.13 | Hide `sales@` until the mailbox exists | Done | `emailLive: false` in `business.json` (#2); footer and schema omit it |

## 4. Products

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 4.1 | Owner's list is the source of truth | Done | `PRODUCT.md`, plan doc |
| 4.2 | Gaps filled by research from primary sources (BIS, mills, catalogues) | Unproven in repo | Evidence is the plan doc, not committed |
| 4.3 | Check for updates and report changes | Unproven in repo | Only the Jindal rename is in the repo (`PRODUCT.md`). IS 2062:2025 and the QCO appear nowhere in the repo yet |
| 4.4 | Never add a product as stocked on our own; separate to-confirm list | Done | Every unconfirmed fact carries `confirmed: false` (`src/data/home.ts:2`) and is left out of production (`src/lib/flags.ts:2`) |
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
| 6.1 | sitemap.xml | Done | Sitemap built with Home in it (`astro.config.mjs:19`); `dist/sitemap-index.xml` |
| 6.2 | robots.txt | Done | `public/robots.txt` (#1) |
| 6.3 | No stray noindex | Done | `scripts/check-seo.mjs` fails on unexpected noindex (#1) |
| 6.4 | Canonical tags | Done | `Base.astro`; checked by `check-seo.mjs` |
| 6.5 | Unique title and description per page | Done | `check-seo.mjs` checks uniqueness |
| 6.6 | One h1, proper heading order | Done | One h1 per page (`scripts/check-seo.mjs:51`); heading order via Lighthouse accessibility = 1 (`lighthouserc.json:35`) |
| 6.7 | Alt text on every image | Done | `check-seo.mjs`; logo is decorative beside the name |
| 6.8 | Schema markup | Done | `LocalBusiness` + `Organization` (#1); `BreadcrumbList` per page |
| 6.9 | Internal links; fix broken links | Done | Nav only links live pages; `linkinator` in CI |
| 6.10 | Compressed images | Done | AVIF/WebP at six widths, quality 62: `src/components/Photo.astro:105` |
| 6.11 | Good Core Web Vitals | Done | Lighthouse in CI: LCP ≤ 2.5 s (Google's "good" line; a photo hero cannot reach 2 s on a simulated slow phone), CLS ≤ 0.02, TBT ≤ 100 ms budgets |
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
| 6.22 | `_redirects` for the old site's URLs | Done | `public/_redirects:3` |
| 6.23 | Fix every 404 | Done | 404 page (#1); link checker in CI |
| 6.24 | Breadcrumbs, visible and in schema | Done | `Breadcrumbs.astro` (#1) |
| 6.25 | No orphan pages | Done | Nav only lists live pages; every page reachable from nav or hub |
| 6.26 | No CLS; under 2 s on mobile | Done | Fallback-font metrics, fixed image sizes, Lighthouse budgets |
| 6.27 | Descriptive image file names, no text baked in, WebP/AVIF | Done | Slot-named files, no text in images, AVIF/WebP: `src/components/Photo.astro:105` |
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
| 6.43 | Titles ≤ 60, descriptions 150–160 | Done | `scripts/check-seo.mjs:50` |
| 6.44 | Merge thin pages with a 301 | Later | Phase 2, if a family stays thin (rails) |
| 6.45 | Match intent; long-tail local first | Next | Every page's main phrase in the plan |

## 7. Front-end stack

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 7.1 | Framework | Done | Astro 7.4 static (#1) |
| 7.2 | Hosting | Done | Cloudflare Workers static assets (`wrangler.jsonc`) |
| 7.3 | Image handling | Done | `scripts/photos.mjs:34` (grade, resize) and `src/components/Photo.astro:102` (AVIF/WebP, sizes, lazy, hero priority) |
| 7.4 | Low latency, fast on a cheap phone on 4G | Done | Lighthouse on simulated Slow 4G; real-phone test before launch |
| 7.5 | Font loading | Done | Self-hosted, subset, preload, metric-matched fallbacks (#1) |
| 7.6 | Smooth scrolling | Done | Native scrolling only; no scroll hijack |
| 7.7 | Smooth animation | Done | Composite-only properties: press and colour steps (`src/styles/base.css:333`); the panel and menu use opacity and translate |
| 7.8 | Speculation Rules prefetch | Done | `public/speculationrules.json:13` served by `public/_headers:12` |
| 7.9 | Test on a real cheap Android phone and throttled Slow 4G | Later | Before Phase 1 goes live (`docs/launch.md`); Slow 4G already in CI |

## 8. UX laws

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 8.1 | Fitts's law | Done | 52px buttons (`src/styles/tokens.css:77`), 8px hit slop (`src/styles/base.css:328`), bar in the thumb zone (`src/components/ActionBar.astro:26`); tests `tests/pages.spec.ts:121` |
| 8.2 | Hick's law | Done | Four items plus Enquire: `src/data/nav.ts:12` (About shows when its page ships); one primary per section |
| 8.3 | Doherty threshold | Done | Press state 100ms (`src/styles/tokens.css:83`); Speculation Rules prerender (`public/speculationrules.json:13`) |
| 8.4 | Miller's law | Done | Seven or fewer per group: chips (`src/data/home.ts:116`), table rows (`src/data/home.ts:144`), register rows by category (`src/data/home.ts:208`) |
| 8.5 | Postel's law | Done | `src/lib/enquiry.ts:7` and `src/lib/enquiry.ts:23`; tests `tests/unit/rules.test.ts:29` |
| 8.6 | Jakob's law | Done | Logo left, links, Enquire right (`src/components/Header.astro:32`); footer contact block (`src/components/Footer.astro:5`) |
| 8.7 | Frequency of use: the more used, the less it animates | Done | Bar and menu links: press state only (`src/components/ContactActions.astro:77`, `src/components/Header.astro:285`) |

## 9. The 12 animation principles

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 9.1 | Squash and stretch | Done | WhatsApp switch knob stretches while it travels: `src/components/EnquiryForm.astro:292` |
| 9.2 | Anticipation | Done | Send dips 80ms before the request: `src/components/EnquiryForm.astro:420` |
| 9.3 | Staging | Done | Stage the focus at 40%: `src/components/Header.astro:263`, `src/components/EnquiryDialog.astro:62` |
| 9.4 | Pose to pose | Done | Defined start and end states, transitions between them (pose to pose): `src/components/Header.astro:197` |
| 9.5 | Follow-through | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the card-then-text follow-through ran on scroll and was removed |
| 9.6 | Slow in, slow out | Done | Easing tokens; no linear motion (#1) |
| 9.7 | Arcs | Done | Enquire → panel moves on an arc: `src/components/EnquiryDialog.astro:162` |
| 9.8 | Secondary action | Changed | The stock register was removed with the lighter Home and range pages (review 2026-12-12); the secondary answer is the press state on every link (`src/styles/base.css:333`) |
| 9.9 | Snappy timing | Done | Duration tokens 100–300 ms (#1) |
| 9.10 | Exaggerated feedback | Done | Exaggeration on press only: scale 0.97 (`src/styles/base.css:333`) |
| 9.11 | Solid drawing (3D) | N/A | No 3D or illustrated objects on this site; photos carry the material |
| 9.12 | Overall appeal | Done (review) | One authored moment per surface; critique and finish review in the Home PR |

## 10. Motion timing rules

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 10.1 | Stagger ~50 ms | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the scroll stagger was removed |
| 10.2 | Dropdowns/menus 150–250 ms | Done | Menu 180ms in / 126ms out: `src/styles/tokens.css:87` |
| 10.3 | Exits shorter than entrances | Done | Exits ≈70% of entrances: `src/styles/tokens.css:86`, `src/styles/tokens.css:90` |
| 10.4 | Popovers from scale 0.95 with fade | Done | `src/components/Header.astro:243` with fade, origin at the button (`src/components/Header.astro:241`) |
| 10.5 | Ease-out for entering; ease-in-out for moving; never linear | Done | Tokens (#1) |
| 10.6 | Squash and stretch on toggles | Done | `src/components/EnquiryForm.astro:292` |
| 10.7 | Anticipation | Done | `src/components/EnquiryForm.astro:420` |
| 10.8 | Follow-through | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): removed with the stagger |
| 10.9 | Arcs | Done | `src/components/EnquiryDialog.astro:162` |
| 10.10 | No bounce on everyday UI | Done | No bounce easing anywhere |
| 10.11 | Pause to confirm success | Done | Tick held 600ms, then the thank-you: `src/scripts/site.ts:207` |
| 10.12 | Expand the same element, don't swap | Done | Enquire grows into the panel (`src/scripts/site.ts:101`); card photo grows into its page (`src/components/HubHero.astro:65`) |
| 10.13 | Crossfade icons with blur | Done | `src/components/Header.astro:194`; plain opacity with reduced motion (`src/components/Header.astro:327`) |
| 10.14 | Rubber band only on custom sliders | N/A | No custom sliders or carousels planned |
| 10.15 | Mask reveal for hero headline only | Changed | The hero load moment was dropped: it hid the already-painted headline (the LCP element) and flashed (review 2026-12-12). The hero paints once, still |
| 10.16 | Stage the focus; dim the rest | Done | `src/styles/tokens.css:23` on the menu and panel backdrops |
| 10.17 | Frequency of use | Done | See 8.7 |
| 10.18 | Respect reduced motion: keep fades, drop movement | Done | Fixed: fades stay, movement and blur go (`src/styles/base.css:491`); test `tests/pages.spec.ts:207` |
| 10.19 | Page transitions ≤ 150 ms crossfade, only without reduced motion | Done | `base.css`, 140 ms (#1) |

## 11. Design skills and tools

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 11.1 | Anthropic frontend-design | Done | Design plan reviewed against generic defaults: DESIGN.md and the private project record; account skill, not vendored |
| 11.2 | Taste | Done | taste-skill vendored without its Stop hook (`.claude/skills/README.md:12`); finish gate run in the Home PR |
| 11.3 | Vercel web-design-guidelines | Done | Vendored in `.claude/skills/` (#2); audit run on each direction (#3); runs before each page is done |
| 11.4 | awesome-design-md (DESIGN.md collection) | Done | DESIGN.md in the Google format (`DESIGN.md:2`); no brand file copied |
| 11.5 | Image to code | N/A | We design in code from real photos; there are no comps to convert |
| 11.6 | Playwright CLI for agents | Done | `@playwright/cli` 0.1.25 in `package.json:31`, exact version, no install scripts; `playwright-cli --version` prints 0.1.25. Publisher: Microsoft (npm maintainers, repo microsoft/playwright-cli) |
| 11.7 | UI/UX Pro Max | Not used | No run output was kept and the two records cited different commits, so it is not claimed (review 2026-12-12): the private project record |
| 11.8 | Impeccable | Done | init, shape (direction contract `.impeccable/surfaces/src-pages-index-astro.md:13`), typeset, bolder (round 4; Home lightened since, audit 2026-12-11: `src/pages/index.astro:68`), polish, critique, detector (`scripts/detect-rendered.sh:26`) |
| 11.9 | Apple design guidelines skill | Done | Found: `apple-design` in emilkowalski/skills `f2a50de`, now at `.claude/skills/apple-design/`. Checked against Apple's HIG in `docs/apple-hig-check.md`. Applied on the Home PR: rows 11.17 to 11.24 |
| 11.10 | Emil Kowalski motion skills | Done | animate / choreograph / emil-design-eng / animation-performance applied to the menu, panel, reveals and press states (DESIGN.md Motion table); `/review-animations` is yours |
| 11.11 | make-interfaces-feel-better | Done | Tabular numbers, image edges on dark grounds (`src/pages/index.astro:39`), hit slop, optical alignment (`src/styles/base.css:344`) |
| 11.12 | Google Chrome modern-web-guidance: legacy scan | Done | CI (#1) |
| 11.13 | modern-web-guidance used for guidance while building | Done | `docs/modern-web-guidance.md:5` |
| 11.14 | DESIGN.md in the repo root | Done | `DESIGN.md:209` |
| 11.15 | Proof in each PR: Impeccable critique, slop-detector output, Vercel findings and what changed | Unproven in repo | PR descriptions are not in the repo. `design/directions/README.md` holds part of it |
| 11.16 | Attention check with UMSI++ (local, free) | Next | Home, MS plates and Contact screenshots; Orion skipped |
| 11.17 | Apple: deference (content first; header and bar stay light) | Done | Photos lead; header over the photo with a light gradient only (`src/components/Header.astro:86`) |
| 11.18 | Apple: concentricity | Done | `src/styles/base.css:446` used in the menu (`src/components/Header.astro:294`); unit test `tests/unit/rules.test.ts:17` |
| 11.19 | Apple: motion purposeful, brief, cancellable, optional | Done | Brief, cancellable (transitions), optional (`src/styles/base.css:490`) |
| 11.20 | Apple: spacing around controls (about 12 pt bezelled, 24 pt plain) | Done | Buttons spaced 12px (`src/components/ContactActions.astro:55`); footer links 24px apart (`src/components/Footer.astro:184`) |
| 11.21 | Apple: type hierarchy from weight, size, colour; few typefaces | Done | Hierarchy from weight, size and colour; two Archivo weights (`DESIGN.md:291`) |
| 11.22 | Apple: 44 pt targets (48 px token) and hit slop | Done | `src/styles/tokens.css:75` and `src/styles/tokens.css:76` |
| 11.23 | Apple.com as reference: one message per section | Done | One message per section, listed in the page outline: `src/pages/index.astro:6` |
| 11.24 | Apple.com as reference: photo-led storytelling | Done (stand-in photos) | Photo-led hero, counters and reasons; real temporary photos replace the stand-ins (`TEMP-PHOTOS.md:1`) |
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
| 12.2 | "Steel you can feel"; serious stockist | Done | `.impeccable/surfaces/src-pages-index-astro.md:14` |
| 12.3 | Full-width photo hero with bold headline; marked placeholders at the right size and crop | Done | `src/pages/index.astro:39` (round 11: full-screen photo hero, light-slit opening) |
| 12.4 | Display face with character; Plex body; Plex Mono for sizes and grades | Done | `src/styles/tokens.css:26`, `src/styles/tokens.css:27`, `src/styles/tokens.css:29` |
| 12.5 | Much bigger headline-to-body jump | Done | Hero 6.6× body at 1280, 2.7× at 390: `src/styles/tokens.css:43` |
| 12.6 | Light sections alternate with a dark graphite one | Changed | Audit 2026-12-11 (user: lighter, one quote path): light grounds alternate (bone, white); graphite only for the ask card (`src/pages/index.astro:112`) and the footer |
| 12.7 | Orange used boldly in a few places | Done | Orange on actions only; the enquiry wall became one link to the shared panel (`src/pages/index.astro:112`) |
| 12.8 | Thin ruled lines and a visible grid | Done | Ruled rows on the range lists (`src/components/FamilyList.astro:43`) and brand lists (`src/components/BrandsWeStock.astro:49`) |
| 12.9 | Grade and thickness chips in mono | Done | `src/styles/base.css:416` |
| 12.10 | Spec-sheet card per product group | Partial | Counter cards carry chips and a one-line spec (`src/data/home.ts:109`); full spec-sheet cards on the hub PRs |
| 12.11 | Mills and brands as text, no logos | Done | Names only, from data, unconfirmed in preview only: `src/components/BrandsWeStock.astro:17` |
| 12.12 | Home sections: hero, proof strip, two hub image cards, spec table, why buy here, enquiry block, footer | Changed | Audit 2026-12-11 (user: lighter, one quote path): hero, ranges, jobs, ask, why us, who you are buying from, footer: `src/pages/index.astro:35` … `src/pages/index.astro:130` |
| 12.13 | Motion: hero mask wipe once, stagger, press states | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the wipe and stagger were removed; press states remain (`src/styles/base.css:333`) |
| 12.14 | Hit slop larger than the visible button on the bar and links | Done | `src/styles/base.css:328`; test `tests/pages.spec.ts:121` |
| 12.15 | Phone action bar doesn't cover content | Done | Body padding = bar + safe area (#2); Playwright test |
| 12.16 | Type specimen labels on their own line | Done | `styleguide.astro` (#2) |
| 12.17 | Footer phones stacked on mobile | Done | `Footer.astro` (#2) |

## 13. UI polish rules

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 13.1 | Drop redundant labels | Done | Every section names itself in a visible heading (`src/pages/index.astro:133`); no eyebrows |
| 13.2 | Italicise one key word in headline | N/A (dropped by decision) | Your decision in the second message |
| 13.3 | Monospace only where needed | Done | `src/styles/base.css:238` |
| 13.4 | Use a design system | Done | `DESIGN.md:3` |
| 13.5 | Show the actual product | Later | Owner's photos; placeholders are marked until then |
| 13.6 | Make the main feature bigger | Done | Hero is the largest type on the page (`DESIGN.md:291`) |
| 13.7 | Work with spacing | Done | Spacing tokens; detector checks cramped padding |
| 13.8 | Specific, not generic, headline | Done | `src/pages/index.astro:52` |
| 13.9 | CTA stands out | Done | WhatsApp in orange everywhere |
| 13.10 | One accent colour | Done | Flyer orange |
| 13.11 | Consistent icons | Done | One 24 px, 1.75-stroke set (`Icon.astro`) |
| 13.12 | Remove unnecessary decoration | Done | Detector: 0 findings on rendered production pages (`scripts/detect-rendered.sh:3`) |
| 13.13 | Concentric corners | Done | `src/styles/base.css:446` |
| 13.14 | Inner = outer − border − padding | Done | `base.css`, `radius.ts` |
| 13.15 | Count the border | Done | `--outer-bw` in the formula |
| 13.16 | Never below half the outer radius | Done | `max(…, r/2)` |
| 13.17 | Ease back to own radius as padding grows | Done | Gradual ease-back in CSS too: `src/styles/base.css:448` |
| 13.18 | Built as a CSS variable or function | Done | CSS custom properties + TS helper |
| 13.19 | Research CSS `corner-shape` | Done | the private project record |
| 13.20 | Improve text contrast | Done | WCAG AA check in CI (#1); detector contrast rule (#3) |
| 13.21 | Balanced headline wrapping | Done | `text-wrap: balance` / `pretty` |
| 13.22 | Optical alignment | Done | `src/styles/base.css:344` |
| 13.23 | Tabular numbers | Done | `font-variant-numeric: tabular-nums` site-wide |
| 13.24 | Loading states | Done | Only the form loads something: `src/components/EnquiryForm.astro:425` |
| 13.25 | Animate feedback only where it helps | Done | Press, menu, panel, send only; nothing animates on frequent actions |
| 13.26 | Delete filler badges | Done | None used; "owner to confirm" flags are deliberate and temporary |

## 14. Interaction details

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 14.1 | Pre-rendering (static pages) | Done | Astro static (#1) |
| 14.2 | Image placeholders, build time only | Done | `scripts/photos.mjs:89` |
| 14.3 | Skeleton loaders | N/A | Nothing on a static page loads late |
| 14.4 | View transitions | Done | 140 ms crossfade (#1) |
| 14.5 | Interruptible animations | Done | CSS transitions and view transitions only: `src/styles/base.css:333`, `src/scripts/site.ts:83` |
| 14.6 | Hit slop | Done | `src/styles/base.css:328` |
| 14.7 | Safe-area insets | Done | Action bar (#1) |
| 14.8 | Continuous (squircle) corners | N/A | Your decision: plain radii |
| 14.9 | Safe triangle for dropdowns | N/A | Nothing nests in the phone menu |
| 14.10 | Idempotency key on the form | Done | `src/scripts/site.ts:194` |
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
| 16.2 | Plain Indian English | Done (review) | Copy in plain Indian English; copy-lint run in the Home PR |
| 16.3 | Barnacle SEO: research which listings rank locally and get cited in AI answers, and how to link them to the site | Later | Launch (`docs/launch.md`) |
| 16.4 | Placeholders until the owner gives details | Done | `src/data/business.json` (null = waiting); marked placeholders in the mockups |
| 16.5 | Mobile-first: customers mostly on phones, call/WhatsApp first | Done | Phone action bar (`ActionBar.astro`), 360 px tests |
| 16.6 | WhatsApp links pre-filled per page | Done | `src/lib/business.ts:63-69`, `ContactActions.astro:15`, `tests/pages.spec.ts:97-107` |
| 16.7 | AM/NS IS 2062 Part 2 licence date checked at the primary source (10 July 2026) | Later | Plates PR, with the source link |
| 16.8 | Orion researched (real, price, screenshots only); skipped by decision | Done | Skipped; UMSI++ used instead (not set up yet) |
| 16.9 | Phase 1 scope and the Phase 2 pages after the 32 answers | Done | Plan doc; Phase 1 PR order in this file's header |
| 16.10 | Sales inbox on a proper mailbox; provider unknown | Later | Needs your answer; form PR |
| 16.11 | Drop retry and two-leg delivery: one e-mail only | Done | One e-mail, no retry: `worker/index.ts:192` |
| 16.12 | Tokens and style guide updated to the chosen direction | Done | `src/styles/tokens.css:3`; `src/pages/styleguide.astro:44` |
| 16.13 | Impeccable bolder, typeset, polish | Done | typeset, bolder, polish run; outputs in the PR |
| 16.14 | Hit slop on the phone bar and small links | Done | `src/styles/base.css:328` |
| 16.15 | Directions button (needs the godown Maps pin) | Done (hidden) | `src/components/Footer.astro:69` |
| 16.16 | Reduced-motion CSS keeps fades (`base.css:204` currently removes keyframe fades too) | Done | `src/styles/base.css:491` |
| 16.17 | modern-web-guidance guides applied in the Home PR; PR description names each guide and the file it shaped | Done | `docs/modern-web-guidance.md:5` |
| 16.18 | Slop detector scans rendered pages in CI and is blocking | Done | `.github/workflows/ci.yml:49` |
| 16.19 | Contrast warning in direction C fixed in the real page | Done | Detector clean on rendered pages (`scripts/detect-rendered.sh:3`) |
| 16.20 | One accent colour only (no second accent) | Done | `DESIGN.md:258` |
| 16.21 | Spec table heading "Popular sizes and grades" | Done | `src/data/home.ts:145` |
| 16.22 | Mills not confirmed (Uttam) not counted or shown as supplied | Done | Uttam removed as an old flyer brand (owner review checklist, 2026-12-08); four mills from `src/data/brands.json:29` |
| 16.23 | Every unconfirmed mill, product or standard claim visibly flagged | Done | `src/data/home.ts:2` |
| 16.24 | Footer carries WhatsApp, Call and Enquire (Enquire hidden until Contact is live) | Done | `src/components/Footer.astro:41` |
| 16.25 | Home PR proof: full-page phone and desktop screenshots, a short screen recording of the motion, Impeccable bolder/typeset/polish output, Vercel audit, modern-web-guidance guides, UMSI++ result | Next | Home PR description |
| 16.26 | Required status check (CI) on `main` | Done (by you) | `checks` is required on `main` (you set it, 2026-12-07) |
| 16.27 | Test inbox only, sales address hidden until the mailbox exists | Done | `business.json` `emailLive: false`; footer and schema hide it |
| 16.28 | Admin rights not used; only branches and pull requests | Done | Since 2026-12-07: PR #2 retargeted by `gh api` on pulls only |

## 17. Home design brief (fifth message): items with no earlier row

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 17.1 | Direction A + C: C as base, exactly three things from A | Changed | `.impeccable/surfaces/src-pages-index-astro.md:15`; mono standards line (`src/data/home.ts:11`). The statement band and the orange enquiry wall were removed (Audit 2026-12-11 (user: lighter, one quote path)) |
| 17.2 | Temporary free-licence photos, TEMP-PHOTOS.md with slot, source and licence | Waiting on you | Pipeline and manifest ready (`photos/manifest.json:5`, `TEMP-PHOTOS.md:1`); photo sites are blocked from this workspace, so the stand-ins are replaced when you attach the photos |
| 17.3 | No "Photo to come" text on the page; notes in code comments only | Done | Notes are code comments only: `src/components/HubHero.astro:35` |
| 17.4 | One grade for every photo (cool shadows, warm highlights); scrim only where text sits | Done | `scripts/photos.mjs:34`; text no longer sits on the hero photo (round 5b); one left scrim behind the hero text (`src/pages/index.astro:179`) |
| 17.5 | Image pipeline: AVIF/WebP, explicit sizes, build-time placeholder colour, hero priority, rest lazy | Done | `src/components/Photo.astro:105`, `src/components/Photo.astro:96`, `src/styles/photo-placeholders.css:2` |
| 17.6 | Proof strip: unconfirmed facts marked for us only, hidden in production | Done | `src/lib/flags.ts:2`; production build has none (detector run on it) |
| 17.7 | Spec table with sticky header; stacked rows with labels on phones; "Ask for any size" | Changed | The spec table left Home (user 2026-12-09) and the register left the steel pages (review 2026-12-12); each steel page carries a spec card (`src/components/SpecCard.astro:13`) |
| 17.8 | Enquiry wall: name, phone, what you need, Send; WhatsApp and Call as alternatives | Changed | Audit 2026-12-11 (user: lighter, one quote path): no second form on Home; Send an enquiry opens the shared panel (`src/pages/index.astro:118`); WhatsApp and Call in the hero and phone bar |
| 17.9 | DESIGN.md written first, in the Google DESIGN.md format | Done | `DESIGN.md:2` |
| 17.10 | Every colour pair passes AA; large text AAA where possible | Done | `scripts/check-contrast.mjs:12` |
| 17.11 | Every font has ₹ and tabular figures (checked before choosing) | Done | `DESIGN.md:289` |
| 17.12 | 8 px spacing base, generous section padding | Done | `src/styles/tokens.css:50`, `src/styles/tokens.css:59` |
| 17.13 | Grain texture on dark sections only, tiny file | Done | Superseded by the unslop pass (2026-12-11): grain removed as trend decoration; {src/styles/base.css::.on-dark {} |
| 17.14 | Components: button (3), chip, card, spec table, proof figure, form field, phone bar, menu, footer | Done | `DESIGN.md:366`; built in `src/styles/base.css:406`, `src/styles/base.css:416` |
| 17.15 | References: 3–5 premium industrial sites and apple.com, with what was taken | Done | the private project record |
| 17.16 | Checks: critique, detector, Vercel, taste gate, fix-layout-shift, break-ui, screenshots at 360/390/768/1280, axe, Lighthouse, Unlighthouse | Done | Outputs and changes listed in the Home PR description; tests `tests/pages.spec.ts:207` |
| 17.17 | Attention check if a model fits (under 1 GB, CPU, no account) | Skipped (doesn't fit) | UNISAL via hotgaze needs PyTorch with its CUDA libraries from PyPI, about 2.2 GB; without them it won't import. Over your 1 GB cap, so skipped; hosted trial on the finished page instead |
| 17.18 | Short screen recording of hero load, card tap, menu and form send on a phone viewport | Done | `scripts/record-motion.mjs:4`; output `screenshots/review/home-motion.mp4` |
| 17.19 | Opus for direction, copy and decisions; Sonnet subagents for checks; Haiku for screenshots and link collection | Done (session) | Direction, copy and decisions in the main thread; checks by Sonnet reviewers in parallel; link collection by Haiku (session log; not a repo artifact) |
| 17.20 | Acceptance bar: next to a premium industrial brand site it isn't the cheaper one | Next | Judged on the real-photo screenshots; the critique's verdict on stand-ins was "not yet" |

## 18. Round 2: the owner's input and the design fixes (2026-12-07)

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 18.1 | Current brands only (Addison, Ojasvi, Freemans, Savsol, Sunmig); the flyer's old brands off the site | Done | `src/data/brands.json:45`; no old brand left in `src/` (checked by `grep`) |
| 18.2 | Category-first: pages and navigation are categories; brands are data in one file | Done | `src/data/categories.ts:44`; `src/data/brands.json:2` |
| 18.3 | "Brands we stock" on each category page, read from the brand file | Done | `src/components/BrandsWeStock.astro:17`; used by `src/pages/tools/[category].astro:77` |
| 18.4 | No brand pages; no brand in any URL or page title | Done | `src/pages/tools/[category].astro:39`: category name only; brands live in data |
| 18.5 | Logos only where the owner confirms dealer status; otherwise names as text | Done | `src/data/brands.json:2` |
| 18.6 | Still looks full when a category has one brand | Done | `src/components/BrandsWeStock.astro:4` |
| 18.7 | Each category page targets the category search | Done | `src/data/categories.ts:72` |
| 18.8 | Home strip: "Mills and brands we stock", grouped by category, from the same file | Done | `src/data/home.ts:205` |
| 18.9 | Hold adhesives and sealants, and tapping attachments | Done | `src/data/categories.ts:99` |
| 18.10 | Hero search by grade, size or product, static index, no server | Done | Pagefind 1.6.0, built after the site (`package.json:10`); hero box on desktop `src/pages/index.astro:57`; `src/scripts/site.ts:316`; no-JS page `src/pages/search/index.astro:22` |
| 18.11 | Credential chips under the headline, only what the owner confirms | Done | `src/data/home.ts:14` |
| 18.12 | "Request a quote" alongside Enquire, WhatsApp and Call | Done | `src/components/AskBuilder.astro:25`; quote via the enquiry form `src/components/EnquiryForm.astro:29` |
| 18.13 | "Industries we serve" tiles that lead to an enquiry | Done | `src/pages/index.astro:96` |
| 18.14 | Specs bar on each category page, owner's figures only | Done | `src/components/SpecsBar.astro:3` |
| 18.15 | Enquiries routed by intent (enquiry, quote, dispatch) | Done | `src/lib/enquiry.ts:32`; form `src/components/EnquiryForm.astro:42` |
| 18.16 | Real numbers in the HTML; nothing counts up from zero | Done | `src/components/SpecsBar.astro:5` |
| 18.17 | MTC and inspection FAQ | Later | MS plates PR (MTC and BIS section) |
| 18.18 | Certificates and MTC proof with the owner's real documents | Later | When the owner sends documents (to-confirm item 42) |
| 18.19 | Brochure or catalogue download | Later | When the owner sends a brochure (item 43) |
| 18.20 | "Where we are" map block | Later | Contact PR, with the godown's Maps pin |
| 18.21 | Godown video, loaded only when tapped | Later | When the owner records it (item 44) |
| 18.22 | Plate weight calculator and grade equivalents | Later | Guides phase (the private project record) |
| 18.23 | Testimonials, only real ones | Later | Only with real customers' permission |
| 18.24 | Brand-partner section explaining each relationship | Later | When dealer status is confirmed (item 35) |
| 18.25 | Avoid the reference sites' mistakes (contradictory figures, placeholders, "#" links, mega menus, query-string URLs, typos, unproven claims) | Done | the private project record; link checker in CI (`package.json:16`) |
| 18.26 | Research Ojasvi and Sunmig; uncertainty on the to-confirm list | Done | the private project record |
| 18.27 | Proof strip: neat grey "to confirm" in preview; production looks right with 2–3 items | Superseded | Round 3 replaced the figures with things to check; rows wait for the owner, preview shows them grey (`src/pages/index.astro:294`) |
| 18.28 | Hero: support line and standards line larger and higher contrast on phones; search under the buttons | Done | phone hero is headline, search and one WhatsApp button (`src/pages/index.astro:61`); the builder has its own band (`src/pages/index.astro:117`) |
| 18.29 | "Steel on the floor" band: tighter crop and text higher on phones | Done | `src/pages/index.astro:206`: phone scrim from the bottom |
| 18.30 | Phone spec rows: more space, bolder item name | Changed | Phone spec rows left Home (user 2026-12-09); steel pages use the spec card rows: `src/components/SpecCard.astro:13` |
| 18.31 | Enquiry form: wider field column and more vertical rhythm on desktop | Changed | Audit 2026-12-11 (user: lighter, one quote path): the form lives in the shared panel and on Contact (`src/pages/contact/index.astro:39`); `src/components/EnquiryForm.astro:177` |
| 18.32 | Footer: Directions slot (hidden); buttons in the same order everywhere: WhatsApp, Call, Enquire (owner, round 4) | Done | `src/components/ContactActions.astro:3`; Directions `src/components/Footer.astro:60` |
| 18.33 | Note in the checklist which taste-skill rules we overrode, and why | Done | `docs/brief-checklist.md:425` |
| 18.34 | Attention check: hosted trial once the real photos are in | Later | After the real photos (hosted trial, e.g. Attention Insight) |
| 18.35 | Temporary photos for the six slots, graded, recorded in TEMP-PHOTOS.md | Done | Six free-licence photos with two spares each, recorded in `TEMP-PHOTOS.md:11`; one grade with per-photo dials (`scripts/photos.mjs:30`); only the graded 2400 px masters are committed |
| 18.36 | Text over every photo passes measured contrast (4.5:1, large text 3:1) at 390 and 1280 | Done | `scripts/check-photo-contrast.mjs:2`: 115 elements, 0 failures; blocking in CI (`.github/workflows/ci.yml:52`) |
| 18.37 | Each photo slot crops well on phones and desktop, no awkward cut-offs | Done | Checked per slot at 390 and 1280; hero photo crop `src/pages/index.astro:176` |
| 18.38 | Photo credits shown where the licence asks (CC BY / BY-SA) | Done | `src/components/Footer.astro:27` |

### taste-skill rules we overrode, and why

| taste-skill rule | What we do instead | Why |
|---|---|---|
| House rule 9: no real phone numbers, house numbers, postcodes or GST; `.example` contacts | Real phones, full address, GST when confirmed | Call and WhatsApp are the main actions, and LocalBusiness schema and NAP consistency need the real details (brief: footer, phone bar) |
| Every hero enters with `data-enter`, plus one or two "dealt moments" | The hero headline wipe and the brief's motion table | The owner's brief defines the motion, section by section |
| No scroll-reveal | Stagger 50 ms as items enter | The brief asks for it (motion table: stagger, follow-through) |
| Every section needs a visual | The proof strip, sizes table, register and form are type, table and form | The brief sets those sections that way |
| At most two hero actions | Enquire, Request a quote, WhatsApp, Call | The brief and the owner ask for all of them |
| Figures no larger than headings | Proof figures are the largest type after the hero | The brief asks for big condensed figures |
| One type system | Stencil (hero), Archivo condensed, Plex Sans, Plex Mono | The brief sets these four roles |
| Dark pages and heroes only for tech | Graphite sections and photo heroes | The brief asks for graphite sections |
| Split pairs: text beside picture | Full-photo counter cards | The brief asks for big photo cards |
| No captions under images; register top rules count as "section air" | Ruled registers | The brief: "set like a mill register" |

## 19. Round 3: "it won't attract the customer" (2026-12-07)

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 19.1 | Install the ADHD divergent-thinking skill, pinned, reviewed | Done | `.claude/skills/adhd/SOURCE.md:4`; register `.claude/skills/README.md:14` |
| 19.2 | Run ADHD on the Home problem for both audiences (Focal's buyers; the studio's future clients) | Done | 5 isolated lenses (game design, inversion, markets, remove the assumption, 10-year-old), 30 ideas, critic and 3 deepened picks; result in PR #4 |
| 19.3 | WhatsApp requirement builder in the hero, works without JavaScript, never claims stock or price | Done | `src/components/AskBuilder.astro:3`; message `src/lib/ask.ts:18`; unit test `tests/unit/rules.test.ts:53`; browser test `tests/pages.spec.ts:237` |
| 19.4 | Industry tiles start a WhatsApp message with the job | Done | `src/data/home.ts:27` |
| 19.5 | Proof you can check replaces "to confirm" figures | Done | `src/data/home.ts:73`; `src/pages/index.astro:133` |
| 19.6 | "Send to your driver" for the address | Done | `src/lib/business.ts:82`; share sheet `src/scripts/site.ts:485` |
| 19.7 | Full skills pass: taste-skill finish gate, emil-design-eng, make-interfaces-feel-better, apple-design | Done | Gate OPEN after 3 rounds; every open FAIL and why in PR #4; polish fixes in `src/scripts/site.ts:411` |
| 19.8 | Owner's size list, godown address, GST, sample MTC, a weekly voice note | Waiting on owner | the private project record |

## 20. Round 4: "wow" against the competitors, both audiences, both devices (2026-12-07)

| # | Item | Status | Where / when / why |
|---|---|---|---|
| 20.1 | Eye-tracking and persona audit reported before changing the site | Done | Personas and saliency heatmaps reported in chat and in PR #4 (Round 4); ledger in the private project record |
| 20.2 | Three directions drawn in Figma; owner chose C (Night Yard) with A's painted marks and B's register | Done | Figma file TTgn3XIQxjQhH41cjaaKdK, sections A, B, C; choice recorded in the private project record |
| 20.3 | Night Yard palette, every pair contrast-checked | Done | `src/styles/tokens.css:17`; pairs `scripts/check-contrast.mjs:37` |
| 20.4 | WhatsApp first: header, menu and every contact row | Done | `src/components/ContactActions.astro:3`; header `src/components/Header.astro:12` |
| 20.5 | Stock register: every line asks on WhatsApp and stamps "On WhatsApp" | Changed | The stock register was removed (review 2026-12-12); asks go through the WhatsApp buttons and the bar |
| 20.6 | Beam gauge: pick an ISMB size, true-proportion drawing, IS 808 figures | Done | live, dimensions only `src/components/BeamGauge.astro:47`; data and sources `src/data/ismb.ts:2`; tests `tests/unit/ismb.test.ts:5` |
| 20.7 | Round-4 motion cut back to the owner's rules: no yard lights; marks once on load; stamp and beam redraw only as feedback | Done | Yard lights cut (owner, 2026-12-08); the round-6 standards scroll and statement band are gone from Home (audit 2026-12-11); stamp only after the user taps Ask; beam redraw 240 ms on tap only (`src/components/BeamGauge.astro:371`); no page-wide crossfade (`src/styles/base.css:481`) |
| 20.8 | Two device tiers: budget phones get the base page, flagships get the extras | Done | `src/scripts/site.ts:18` |
| 20.9 | Phone page shortened (register one line per item, tighter section spacing) | Done | Phone page shortened; spacing `src/styles/tokens.css:60` |
| 20.10 | English only, no Hindi lines, no long dialogue | Done | Ledger rule in the private project record |
| 20.11 | Owner: confirm the beam table (IS 808:1989 or mill-sheet weights) before weights are shown | Partly done | Gauge live with IS 808 dimensions only; weights wait for the owner's table. `src/components/BeamGauge.astro:7` |
| 20.12 | Search: Pagefind static index; hero box on desktop; "Look up a size or grade" opens it | Done | `package.json:10`; `src/pages/index.astro:57`; `src/components/AskBuilder.astro:106` |
| 20.13 | MTC questions (5, confirmed facts only) with FAQ schema | Done | `src/data/home.ts:186`; schema `src/pages/steel/ms-plates/index.astro:61` |
| 20.14 | llms.txt built from the data files | Done | `src/pages/llms.txt.ts:9` |
| 20.15 | Brands: one "what we stock" line each, empty until the owner says | Done | `src/components/BrandsWeStock.astro:33`; data field `src/data/categories.ts:38` |
| 20.16 | Phone first screen: headline and one button; builder opens below it | Done | `src/pages/index.astro:61`; test `tests/pages.spec.ts:239` |
| 20.17 | UI/UX Pro Max | Not used | Not installed or run on this project; nothing on the site claims it |
| 20.18 | Font: Manrope (partner's choice), ₹ and tabular figures, no all-caps headings | Done | `src/styles/base.css:7`; tokens `src/styles/tokens.css:27` |
| 20.19 | Formal, easy Indian English across the site | Done | `src/components/AskBuilder.astro:25`; `src/components/EnquiryForm.astro:97` |
| 20.20 | Scroll effects: hero drift, pinned standards, photo zoom, items slide in (capable devices only) | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): all scroll effects removed, the steel-page register rows included |
| 20.21 | Steel outlines (plate, I-beam, channel, hollow section) draw on scroll | Changed | The drawn steel outlines left Home with the standards poster (Audit 2026-12-11 (user: lighter, one quote path)) |
| 20.22 | Section headings reveal line by line | Changed | Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the line-by-line heading reveal was removed |
| 20.23 | Desktop WhatsApp button grows its label partway down the page | Done | `src/components/WhatsAppFloat.astro:19` |
| 20.24 | Filter chips on the Steel (by standard) and Tools (by brand) pages | Done | `src/components/FilterChips.astro:18`; steel `src/components/FamilyList.astro:21`; tools `src/pages/tools/index.astro:38` |
| 20.25 | Popular sizes and grades collapsed to one line | Done | `src/data/home.ts:145` |

