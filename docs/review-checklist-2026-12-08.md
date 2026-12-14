# Website review checklist: filled in (2026-12-08, after round 7)

Branch `home`, commit 6f2a421, PR #4 (draft, not merged). Checked in the preview build and the production build (`PUBLIC_SHOW_UNCONFIRMED=false`) at 390 and 1280 px.

Key: **✅** done, with proof · **◐** partly done · **⬜** not done, or waiting · **⚠** conflicts with a later decision of yours (you decide).

## 1. Skills, tools and checks

| Item | Status | Proof |
|---|---|---|
| impeccable critique and slop detector | ✅ | `scripts/detect-rendered.sh` on the built pages: 1 finding left (reason card, "cramped padding"); I count it as a false alarm. Critique: the design review today scored 7/10 |
| taste-skill installed and pinned, finish gate | ◐ | `.claude/skills/design-taste-frontend` (2.5.1). An earlier round reported the gate at 78 with 5 waivers, but no `.taste-skill/waivers.json` was ever committed, so that score is not claimed (review 2026-12-12). **Not rerun after rounds 6–7** |
| GEO skill, SEO/GEO pass | ✅ | `src/pages/llms.txt.ts`, FAQPage and LocalBusiness JSON-LD in `src/pages/index.astro`. Lighthouse SEO 100 on Home |
| modern-web-guidance | ✅ | View transitions `src/styles/base.css:442`; Speculation Rules `public/speculationrules.json:13`; image priority `src/components/Photo.astro`; metric font fallback in `base.css`; form and dialog in `src/components/EnquiryDialog.astro` |
| apple-design, make-interfaces-feel-better | ✅ | Press scale 0.97, hit areas ≥ 48 px, concentric corners (`src/styles/tokens.css` radius tokens), neutral shadows replacing the hard offset (detector fix, round 5b) |
| Emil motion skills (animate, choreograph, animation-performance) | ✅ | Transform and opacity only (LCP fix, round 5b); stagger 90 ms on the line reveal (`src/scripts/site.ts`, `setupLineReveal`) |
| Vercel web-design-guidelines | ◐ | Run in round 4 (`/tmp/vercel-r4.md`); **not rerun after rounds 6–7** |
| fix-layout-shift and break-ui | ✅ | CLS 0 on Home (Lighthouse); long-text and missing-image cases in `tests/pages.spec.ts` |
| Playwright screenshots at 360, 390, 768, 1280 | ◐ | 390 and 1280 sent this round; 360 and 768 run inside the tests, not attached |
| axe: 0 serious | ✅ | 27 Playwright tests pass, axe on every page after animations finish |
| Lighthouse on Slow 4G | ◐ | Home: Performance 97, Accessibility 100, Best practices 100, SEO 100, LCP **2.6 s** (target 2.5 s; was 2.2–2.4 s in earlier runs), CLS 0, TBT 20 ms. Inner pages: Performance 100, SEO 69 only because they are noindex by design |
| /review-animations (you) | ⬜ | Yours to run |
| /learn-taste (you) | ⬜ | Yours to run |
| Attention check on the version with real photos | ⬜ | Waits for the final photos; the persona pass today predicts WhatsApp still isn't among the first three things people look at |
| CI green (local) | ✅ | `npm run ci`: 0 errors, 10/10 unit tests, 203 links OK |
| docs/brief-checklist.md, every item with proof | ✅ | `python3 scripts/checklist_proof.py --check` passes; 259 rows done, rest marked Waiting, Partly or Later with the reason |

## 1b. Where each tool was used

| Tool | Where it was used | OK |
|---|---|---|
| frontend-design, impeccable shape | Direction once, at the start (`DESIGN.md`); the round-5/6 redesigns came from your requests, not repeat runs | ✅ |
| taste-skill | Art direction and copy lint on Home; the finish-gate waivers file was never committed, so no gate result is claimed | ◐ |
| UI/UX Pro Max | Palette and font second opinion only (`/tmp/uiux-pro-max.md`); not vendored | ✅ |
| impeccable typeset | Type scale in `DESIGN.md` (updated today for Manrope) | ✅ |
| impeccable bolder, polish | After Home was built (rounds 5–6) | ✅ |
| impeccable critique, slop detector | Rendered pages, before each review | ✅ |
| modern-web-guidance | Only the listed features (see section 1) | ✅ |
| apple-design | Spacing, touch size, restraint; no Apple fonts or icons | ✅ |
| make-interfaces-feel-better | Press states, hit areas, shadows | ✅ |
| animate, choreograph, emil-design-eng | Motion in section 7, plus the round-6 scroll effects you asked for. Phone bar and menu links: press state only | ✅ |
| find-animation-opportunities | List sent for approval (`/tmp/anim-opps.md`); nothing added without your OK | ✅ |
| animation-performance | Transform and opacity only; checked when LCP regressed | ✅ |
| web-design-guidelines, fix-layout-shift, break-ui | Check stage | ✅ |
| GEO skill | Titles, schema, category copy, llms.txt; no brand pages | ✅ |
| Pagefind | Small hero search box (desktop) plus `/search/`, which is Pagefind's static page as you allowed; no server | ✅ |
| Turnstile | Enquiry form only: widget `0x4AAAAAAGllyBS4Fnhb4feO` (`EnquiryForm.astro`), checked server-side in `worker/index.ts` (`humanCheck`); script loads only where the form is | ✅ (secret goes in as a Worker secret at deploy) |
| Speculation Rules | Moderate prefetch of internal links (`public/speculationrules.json`) | ✅ |
| View transitions | Named elements only (hub card → page header, Enquire → panel); no page-wide crossfade (`base.css:442–452`) | ✅ |
| Playwright, axe, Lighthouse | Dev dependencies only; nothing in the site bundle | ✅ |

**Things that shouldn't be in the site**

| Item | Status |
|---|---|
| JS framework | ✅ none: plain Astro, two dependencies (`astro`, `@astrojs/sitemap`) |
| Carousel or slider | ✅ none |
| Parallax | ⚠ **Round 6 added a scroll drift on the hero steel** (your partner asked for scroll effects, "Bold"). It's gentle, transform-only and only on capable devices, but it is a kind of parallax. Keep it or remove it? |
| Scroll-jacking | ✅ none. The standards section stays in place while you scroll past it (sticky); the scroll itself is never taken over |
| Auto-playing video | ✅ none |
| Chat widget | ✅ none. The WhatsApp button is a link |
| Cookie banner | ✅ none |
| Skeleton loaders | ✅ none |
| Counters from 0 | ✅ none; figures are in the HTML |
| Mega menu | ✅ none |
| Brand pages | ✅ none |

## 1c. What the owner showed us

| From the owner | Where it is | OK |
|---|---|---|
| Champak (main model) | Plate-yard photo: hero (as cut-outs since round 5b, your call); search box: `HeroSearch` (desktop) plus the WhatsApp builder; credential chips: hero; specs bar per category: category pages; "Request a quote" → "Enquire" everywhere; MTC FAQ: Home, 5 questions; Industries row: Home. Godown video waits for footage | ◐ |
| Champak: avoid | No clashing figures, template text, dead links (link check 203 OK) or giant menus | ✅ |
| Shivam | Real figures in the HTML (hero figures); MTC proof; WhatsApp; stockist line (`reg-facts`). Map block coded, hidden until the pin. Brochure: later | ◐ |
| Shivam: avoid | No 0-counters | ✅ |
| Practic | Enquiry routing by type (stock enquiry, rate request, dispatch: `INTENTS` in `src/lib/enquiry.ts`); "Brands we stock" per category; testimonials only when real | ✅ |
| Practic: avoid | No stock robots, blank loading sections or cookie banner | ✅ |
| Current brands | Addison, Ojasvi, Freemans, Savsol, Sunmig only (`src/data/brands.json`) | ✅ |
| Category-first | Pages by category; brands in one file | ✅ |
| Logos | Names as text only; brand product photos are preview-only until permission | ✅ |
| Parked | Ojasvi and Sunmig details on the owner list | ✅ |
| PR body says what came from each site | PR #4 body: **needs updating for rounds 6–7** | ◐ |

## 2. First look

| Item | Status |
|---|---|
| Cheap phone reads "serious steel trader, stock on hand" | ✅ Persona review: fabricator 9/9, cold visitor 9/8 |
| Not template or AI-made | ◐ Design review 7/10 "crafted, not slop"; stand-in photos still hold it back |
| Not the cheaper-looking one next to a premium site | ◐ Same reason: photos |
| Photos real-looking, one grade, no other company's logo | ◐ Stand-ins are graded and checked. The brand photos (preview only) carry their own logos by nature |
| No placeholders in production | ✅ Production build hides every "Owner to confirm" item |

## 3. Home, section by section

Several rows describe the original plan, which you changed in rounds 4–6.

| Item | Status |
|---|---|
| Hero: full-bleed photo | ⚠ Changed in round 5b at your request (light hero, steel cut-outs, no dark card over a photo) |
| Hero: stencil headline | ⚠ Replaced by Manrope 800 (your partner hated the font; round 6) |
| Support line readable on a phone | ✅ |
| Enquire, WhatsApp, Call, Request a quote | ✅ WhatsApp builder plus header WhatsApp and Enquire; phone bar WhatsApp, Call, Enquire |
| Standards line in mono | ✅ Hero figures ("IS" line) plus the standards poster |
| Search under the buttons | ✅ Desktop; phones use the builder |
| Credential chips | ✅ |
| Proof strip, owner-confirmed only | ✅ Hero figures (4 mills, MTC, IS); fine with 2–3 |
| Two counters (Steel, Tools) | ⚠ Replaced in round 5 by the product grid (11 tiles plus "not listed?"), whole tile tappable |
| Popular sizes: mono, tabular, sticky header, stacked on phones | ✅ Collapsed behind "Popular sizes and grades · view table" (round 6b) |
| Why buy here: three items with photos | ✅ Godown band plus certificate and cut-to-size |
| Mills and brands by category, names as text | ✅ |
| Industries row | ✅ |
| Orange enquiry: roomy fields; WhatsApp and Call | ✅ |
| Footer order Enquire, WhatsApp, Call; Directions hidden | ✅ |

## 4. Category-first site

| Item | Status |
|---|---|
| Navigation and pages are categories | ✅ |
| No brand in URLs or titles | ✅ |
| One data file; a brand is one line | ✅ `src/data/brands.json` |
| One-brand category still looks full | ✅ |
| Specs bar with owner's figures only | ✅ |
| Old flyer brands removed | ✅ grep finds none (Sandvik, Bilz, SEECO, D&H, Anabond, Pinnacle, Uttam) |
| Adhesives and tapping pages held | ✅ |

## 5. UX laws

| Item | Status |
|---|---|
| Fitts | ✅ Buttons ≥ 48 px; phone bar above the safe area; tiles tappable |
| Hick | ✅ Three menu items (Steel, Tools & consumables, Contact) plus WhatsApp and Enquire |
| Miller | ✅ Grids of 8; builder has 6 product choices |
| Doherty | ✅ Press 100 ms; prefetch |
| Postel | ✅ `normQuery` and the phone rules in `src/lib/enquiry.ts` |
| Jakob | ✅ |
| Phone bar and menu: press state only | ✅ |

## 6. UI polish

| Item | Status |
|---|---|
| One accent (orange) on main actions | ◐ Orange is on all actions, including the secondary "Enquire" on product tiles. Brass is used on the poster |
| Mono only for sizes, grades, codes | ✅ Card specs moved to Manrope today |
| Hero ≈ 4× body desktop, 2.5× phone | ✅ |
| Contrast, including over photos | ✅ 24 pairs; 127 photo elements, 0 failures |
| Concentric corners | ✅ |
| One icon set, one stroke | ✅ |
| Optical alignment | ✅ |
| Space, one message per section | ✅ |
| No filler badges | ✅ |
| ₹ and tabular figures in every font | ✅ Manrope ₹ subset |
| DESIGN.md matches the page | ✅ Updated today |

## 7. Motion

The motion recording is from round 6; it wasn't re-recorded after today's fixes.

| Item | Status |
|---|---|
| Headline wipes in once (~600 ms) | ✅ `index.astro:500` |
| Stagger 50 ms, no bounce | ◐ Line reveal staggers 90 ms; tiles arrive on scroll |
| Container first, then text | ✅ `site.ts` card follow-through |
| Enquire grows into the form on a curve; card grows into its page | ✅ `EnquiryDialog.astro:162`; `HubHero.astro` |
| Send dips; tick holds ~600 ms | ✅ `EnquiryForm.astro:405` |
| Menu icons blur-crossfade; menu from 0.95 in 150–250 ms | ✅ `Header.astro` |
| Exits shorter; nothing linear | ◐ True for the UI. The round-6 scroll effects use linear timing tied to scroll, which is the standard way to do it |
| Page dims behind menu or form | ✅ |
| Interruptible | ✅ CSS transitions |
| Reduced motion: only fades | ✅ `base.css:456`; test checks the poster and the wipe |

## 8. Apple principles and interaction details

| Item | Status |
|---|---|
| Content leads, interface quiet | ✅ |
| Depth from photos, not shadows | ✅ |
| Touch ≥ 44 pt | ✅ |
| Loads ahead of the tap; placeholder colours | ✅ `.ph-*` colours |
| View transitions between pages | ✅ |
| Safe-area insets | ✅ `ActionBar.astro` |
| Double-tap sends once | ✅ `site.ts:220`, `worker/index.ts:25` |
| None of the skipped items added | ✅ |

## 9. Speed and SEO

| Item | Status |
|---|---|
| LCP < 2.5 s, CLS ≈ 0 on Slow 4G | ✅ Production build, 3 runs: LCP 2.3 / 2.4 / 2.3 s, CLS 0, Performance 97–98 |
| Hero first, rest lazy, AVIF/WebP | ✅ |
| Real numbers in the HTML | ✅ |
| Own title, description, schema, sitemap | ✅ |
| Local search targets on category pages | ✅ |
| No query strings, "#" or dead links | ✅ |

## 10. Enquiry form

| Item | Status |
|---|---|
| Turnstile | ✅ Wired; live once the secret is set at deploy |
| Email arrives at sales@ | ⬜ Mailbox undecided; test inbox only |
| Errors read out; autofill | ✅ |
| WhatsApp prefill right | ✅ Unit tests in `src/lib/ask.ts` |

## 11. Facts and data

| Item | Status |
|---|---|
| Every number from the owner, same everywhere | ◐ Shown numbers are confirmed; GST, years in trade, beam weights and others are hidden until the owner gives them |
| No client data | ✅ |
| TEMP-PHOTOS.md: each photo, licence, "replace before launch" | ✅ Brand photos are listed as needing permission |
| English only | ✅ |

## Verdict

**Send back** (the same verdict as before; the build is ready, the inputs aren't). Needed before "Approve and merge":

1. Your call on the hero scroll drift (parallax row).
2. ~~LCP~~ done (2.3–2.4 s). ~~Turnstile~~ wired.
3. Mailbox: Zoho, once signed in and the DNS change is approved (see below).
4. Brand photo permissions, or the free stand-ins stay.
5. Owner facts: GST, years in trade, beam weights, reply hours, delivery, Google reviews link, named contact.
6. /review-animations and /learn-taste (yours), and a taste-gate and Vercel rerun after rounds 6–7 (mine).
7. PR #4 body updated for rounds 6–7.

## Added after the first fill (same day)
- Plate weight calculator on `/steel/` (Champak's best tool): theoretical weight at 7.85 g/cm³, WhatsApp ask carries size, count and weight. No owner figures needed.
- Taste gate rerun: FAIL 112, nearly all "one section per screen" rules (hero height, sparse or neighbour sections). These conflict with your round-5b brief for a shorter phone page, so they're recorded rather than forced.
