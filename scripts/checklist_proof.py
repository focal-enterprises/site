#!/usr/bin/env python3
"""
Resolve proof in docs/brief-checklist.md to real file:line references.

Each entry below sets a row's status and its "Where / when / why" text. Inside
the text, {path::pattern} becomes `path:LINE` for the first line matching the
regex `pattern`; the run FAILS if a pattern no longer matches, so a "Done" row
can't silently lose its proof. Run after editing code:

    python3 -I scripts/checklist_proof.py          # rewrite the checklist
    python3 -I scripts/checklist_proof.py --check  # CI: fail if anything is stale
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHECKLIST = ROOT / "docs/brief-checklist.md"
SHOTS = "PR screenshots `screenshots/review/home-390-full.png`, `home-1280-full.png`"
REC = "recording `screenshots/review/home-motion.mp4`"

MISSING: list[str] = []

def ref(path: str, pattern: str) -> str:
    try:
        lines = (ROOT / path).read_text(encoding="utf-8").splitlines()
    except FileNotFoundError:
        MISSING.append(f"{path} (no such file)")
        return f"`{path}:?`"
    rx = re.compile(pattern)
    for i, line in enumerate(lines, 1):
        if rx.search(line):
            return f"`{path}:{i}`"
    MISSING.append(f"{path} :: {pattern}")
    return f"`{path}:?`"

def fill(text: str) -> str:
    return re.sub(r"\{([^{}:]+)::([^{}]+)\}", lambda m: ref(m.group(1), m.group(2)), text)

I = "src/pages/index.astro"
B = "src/styles/base.css"
T = "src/styles/tokens.css"
H = "src/components/Header.astro"
F = "src/components/Footer.astro"
FORM = "src/components/EnquiryForm.astro"
DLG = "src/components/EnquiryDialog.astro"
JS = "src/scripts/site.ts"
TEST = "tests/pages.spec.ts"
UNIT = "tests/unit/rules.test.ts"

ROWS = {
    # 2. Pages
    "2.1": ("Done", "Home: {src/pages/index.astro::id=\"hero-title\"}; Enquire/WhatsApp/Call {src/components/ContactActions.astro::data-enquire}; Directions coded, hidden until the Maps pin ({src/components/Footer.astro::b.mapsUrl &&})"),
    "2.9": ("Done", "{src/components/Footer.astro::<footer class}: name, address, phones; WhatsApp in the closing line ({src/components/Footer.astro::close-btn})"),
    "2.10": ("Done", "{src/components/ActionBar.astro::variant=\"bar\"}: WhatsApp, Call, Enquire; test {tests/pages.spec.ts::WhatsApp, Call, Enquire}"),
    "2.11": ("Later", "Hub tops built now ({src/pages/steel/index.astro::HubHero}, {src/pages/tools/index.astro::HubHero}, noindex); full hubs in their own PRs"),
    # 3. Form (built on Home now; sending arrives with the Contact PR)
    "3.3": ("Done", "{src/components/EnquiryForm.astro::name=\"name\"} and {src/components/EnquiryForm.astro::name=\"phone\"} required; rules {src/lib/enquiry.ts::export function validate}"),
    "3.7": ("Done", "Thank-you with Call and WhatsApp: {src/components/EnquiryForm.astro::data-thanks}"),
    "3.8": ("Done (format)", "One field per line: {src/lib/enquiry.ts::export function formatEnquiryEmail}. Reply-To is set when sending lands (Contact PR)"),
    "3.9": ("Done (client)", "Sent only on `ok: true`; on failure the details stay and WhatsApp opens pre-filled ({src/scripts/site.ts::data-whatsapp-fallback}). Mail acceptance: Contact PR"),
    "3.10": ("Done", "Consent notice beside the form: {src/components/EnquiryForm.astro::class=\"notice\"}. Link to Privacy when that page ships"),
    "3.11": ("Done", "Unticked by default: {src/components/EnquiryForm.astro::name=\"updates\"}"),
    "3.12": ("Partial", "Honeypot {src/components/EnquiryForm.astro::name=\"website\"}, idempotency key {src/scripts/site.ts::randomUUID} and {worker/index.ts::async function seenBefore}. Turnstile: Contact PR (needs keys)"),
    "4.4": ("Done", "Every unconfirmed fact carries `confirmed: false` ({src/data/home.ts::confirmed: false}) and is left out of production ({src/lib/flags.ts::showUnconfirmed})"),
    # 6. SEO
    "6.1": ("Done", "Sitemap built with Home in it ({astro.config.mjs::NOT_IN_SITEMAP}); `dist/sitemap-index.xml`"),
    "6.6": ("Done", "One h1 per page ({scripts/check-seo.mjs::h1s !== 1}); heading order via Lighthouse accessibility = 1 ({lighthouserc.json::accessibility})"),
    "6.10": ("Done", "AVIF/WebP at six widths, quality 62: {src/components/Photo.astro::formats=}"),
    "6.22": ("Done", "{public/_redirects::/index.html}"),
    "6.27": ("Done", "Slot-named files, no text in images, AVIF/WebP: {src/components/Photo.astro::formats=}"),
    "6.43": ("Done", "{scripts/check-seo.mjs::desc.length < 150}"),
    # 7. Stack
    "7.3": ("Done", "{scripts/photos.mjs::function grade} (grade, resize) and {src/components/Photo.astro::<Picture} (AVIF/WebP, sizes, lazy, hero priority)"),
    "7.7": ("Done", "Composite-only properties: press and colour steps ({src/styles/base.css::\\.btn:active}); the panel and menu use opacity and translate"),
    "7.8": ("Done", "{public/speculationrules.json::\"eagerness\": \"moderate\"} served by {public/_headers::Speculation-Rules}"),
    # 8. UX laws
    "8.1": ("Done", "52px buttons ({src/styles/tokens.css::--btn-h}), 8px hit slop ({src/styles/base.css::\\.hit::after}), bar in the thumb zone ({src/components/ActionBar.astro::safe-area-inset-bottom}); tests {tests/pages.spec.ts::hit slop}"),
    "8.2": ("Done", "Four items plus Enquire: {src/data/nav.ts::export const mainNav} (About shows when its page ships); one primary per section"),
    "8.3": ("Done", "Press state 100ms ({src/styles/tokens.css::--dur-press}); Speculation Rules prerender ({public/speculationrules.json::moderate})"),
    "8.4": ("Done", "Seven or fewer per group: chips ({src/data/home.ts::chips: \\[}), table rows ({src/data/home.ts::Seven or fewer}), register rows by category ({src/data/home.ts::export const ranges})"),
    "8.5": ("Done", "{src/lib/enquiry.ts::export function normalisePhone} and {src/lib/enquiry.ts::export function normaliseSizes}; tests {tests/unit/rules.test.ts::Postel: phones}"),
    "8.6": ("Done", "Logo left, links, Enquire right ({src/components/Header.astro::<nav class=\"wide\"}); footer contact block ({src/components/Footer.astro::id=\"contact\"})"),
    "8.7": ("Done", "Bar and menu links: press state only ({src/components/ContactActions.astro::\\.bar \\.btn:active}, {src/components/Header.astro::Frequent action: press state only})"),
    # 9. 12 principles
    "9.1": ("Done", "WhatsApp switch knob stretches while it travels: {src/components/EnquiryForm.astro::Squash and stretch: the knob}"),
    "9.2": ("Done", "Send dips 80ms before the request: {src/components/EnquiryForm.astro::data-state=\"anticipate\"}"),
    "9.3": ("Done", "Stage the focus at 40%: {src/components/Header.astro::\\.menu::backdrop}, {src/components/EnquiryDialog.astro::\\.panel::backdrop}"),
    "9.4": ("Done", "Defined start and end states, transitions between them (pose to pose): {src/components/Header.astro::\\.menu:popover-open}"),
    "9.5": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the card-then-text follow-through ran on scroll and was removed"),
    "9.7": ("Done", "Enquire → panel moves on an arc: {src/components/EnquiryDialog.astro::@keyframes enquiry-arc}"),
    "9.8": ("Changed", "The stock register was removed with the lighter Home and range pages (review 2026-12-12); the secondary answer is the press state on every link ({src/styles/base.css::\\.btn:active})"),
    "9.10": ("Done", "Exaggeration on press only: scale 0.97 ({src/styles/base.css::\\.btn:active})"),
    "9.12": ("Done (review)", "One authored moment per surface; critique and finish review in the Home PR"),
    # 10. Motion timing
    "10.1": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the scroll stagger was removed"),
    "10.2": ("Done", "Menu 180ms in / 126ms out: {src/styles/tokens.css::--dur-pop-in}"),
    "10.3": ("Done", "Exits ≈70% of entrances: {src/styles/tokens.css::--dur-menu-out}, {src/styles/tokens.css::--dur-collapse}"),
    "10.4": ("Done", "{src/components/Header.astro::scale: 0.95;} with fade, origin at the button ({src/components/Header.astro::transform-origin: top right})"),
    "10.6": ("Done", "{src/components/EnquiryForm.astro::Squash and stretch: the knob}"),
    "10.7": ("Done", "{src/components/EnquiryForm.astro::data-state=\"anticipate\"}"),
    "10.8": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): removed with the stagger"),
    "10.9": ("Done", "{src/components/EnquiryDialog.astro::@keyframes enquiry-arc}"),
    "10.11": ("Done", "Tick held 600ms, then the thank-you: {src/scripts/site.ts::--dur-hold}"),
    "10.12": ("Done", "Enquire grows into the panel ({src/scripts/site.ts::viewTransitionName = \"enquiry\"}); card photo grows into its page ({src/components/HubHero.astro::view-transition-name: hub-steel})"),
    "10.13": ("Done", "{src/components/Header.astro::filter: blur\\(4px\\)}; plain opacity with reduced motion ({src/components/Header.astro::filter: none !important})"),
    "10.15": ("Changed", "The hero load moment was dropped: it hid the already-painted headline (the LCP element) and flashed (review 2026-12-12). The hero paints once, still"),
    "10.16": ("Done", "{src/styles/tokens.css::--stage:} on the menu and panel backdrops"),
    "10.18": ("Done", "Fixed: fades stay, movement and blur go ({src/styles/base.css::Fixes the old rule}); test {tests/pages.spec.ts::nothing moves on load or on scroll}"),
    # 11. Skills and tools
    "11.1": ("Done", "Design plan reviewed against generic defaults: DESIGN.md and the private project record; account skill, not vendored"),
    "11.2": ("Done", "taste-skill vendored without its Stop hook ({.claude/skills/README.md::design-taste-frontend}); finish gate run in the Home PR"),
    "11.4": ("Done", "DESIGN.md in the Google format ({DESIGN.md::^version: alpha}); no brand file copied"),
    "11.7": ("Not used", "No run output was kept and the two records cited different commits, so it is not claimed (review 2026-12-12): the private project record"),
    "11.8": ("Done", "init, shape (direction contract {.impeccable/surfaces/src-pages-index-astro.md::## Direction contract}), typeset, bolder (round 4; Home lightened since, audit 2026-12-11: {src/pages/index.astro::Ranges \\(user 2026-12-11}), polish, critique, detector ({scripts/detect-rendered.sh::impeccable@4.13.2})"),
    "11.10": ("Done", "animate / choreograph / emil-design-eng / animation-performance applied to the menu, panel, reveals and press states (DESIGN.md Motion table); `/review-animations` is yours"),
    "11.11": ("Done", "Tabular numbers, image edges on dark grounds ({src/pages/index.astro::hx-photo}), hit slop, optical alignment ({src/styles/base.css::text-box: trim-both})"),
    "11.13": ("Done", "{docs/modern-web-guidance.md::## Used}"),
    "11.14": ("Done", "{DESIGN.md::^# Focal Enterprises}"),
    "11.17": ("Done", "Photos lead; header over the photo with a light gradient only ({src/components/Header.astro::\\.site-header\\.overlay})"),
    "11.18": ("Done", "{src/styles/base.css::@function --concentric} used in the menu ({src/components/Header.astro::--concentric\\(12, 8, 1, 4\\)}); unit test {tests/unit/rules.test.ts::every CSS fallback}"),
    "11.19": ("Done", "Brief, cancellable (transitions), optional ({src/styles/base.css::Reduced motion: keep fades})"),
    "11.20": ("Done", "Buttons spaced 12px ({src/components/ContactActions.astro::gap: 0.75rem}); footer links 24px apart ({src/components/Footer.astro::gap: 0 var\\(--s-3\\)})"),
    "11.21": ("Done", "Hierarchy from weight, size and colour; two Archivo weights ({DESIGN.md::Manrope weights})"),
    "11.22": ("Done", "{src/styles/tokens.css::--hit-min: 48px} and {src/styles/tokens.css::--hit-slop: 8px}"),
    "11.23": ("Done", "One message per section, listed in the page outline: {src/pages/index.astro::why workshops buy here}"),
    "11.24": ("Done (stand-in photos)", "Photo-led hero, counters and reasons; real temporary photos replace the stand-ins ({TEMP-PHOTOS.md::Temporary photos})"),
    # 12. Visual direction
    "12.2": ("Done", "{.impeccable/surfaces/src-pages-index-astro.md::THESIS}"),
    "12.3": ("Done", "{src/pages/index.astro::class=\"hx-photo\"} (round 11: full-screen photo hero, light-slit opening)"),
    "12.4": ("Done", "{src/styles/tokens.css::--font-stencil}, {src/styles/tokens.css::--font-display}, {src/styles/tokens.css::--font-mono}"),
    "12.5": ("Done", "Hero 6.6× body at 1280, 2.7× at 390: {src/styles/tokens.css::--text-hero}"),
    "12.6": ("Changed", "Audit 2026-12-11 (user: lighter, one quote path): light grounds alternate (bone, white); graphite only for the ask card ({src/pages/index.astro::a dark card}) and the footer"),
    "12.7": ("Done", "Orange on actions only; the enquiry wall became one link to the shared panel ({src/pages/index.astro::The one quote path on Home})"),
    "12.8": ("Done", "Ruled rows on the range lists ({src/components/FamilyList.astro::border-top: 2px solid var\\(--graphite\\)}) and brand lists ({src/components/BrandsWeStock.astro::border-top: 2px solid var\\(--graphite\\)})"),
    "12.9": ("Done", "{src/styles/base.css::^\\.chip}"),
    "12.10": ("Partial", "Counter cards carry chips and a one-line spec ({src/data/home.ts::export const counters}); full spec-sheet cards on the hub PRs"),
    "12.11": ("Done", "Names only, from data, unconfirmed in preview only: {src/components/BrandsWeStock.astro::brandsIn\\(slug, showUnconfirmed\\)}"),
    "12.12": ("Changed", "Audit 2026-12-11 (user: lighter, one quote path): hero, ranges, jobs, ask, why us, who you are buying from, footer: {src/pages/index.astro::<!-- 1\\. Hero} … {src/pages/index.astro::<!-- 6\\. Who you}"),
    "12.13": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the wipe and stagger were removed; press states remain ({src/styles/base.css::\\.btn:active})"),
    "12.14": ("Done", "{src/styles/base.css::\\.hit::after}; test {tests/pages.spec.ts::hit slop}"),
    # 13. UI polish
    "13.1": ("Done", "Every section names itself in a visible heading ({src/pages/index.astro::Who you are buying from}); no eyebrows"),
    "13.3": ("Done", "{src/styles/base.css::Data only: sizes, grades}"),
    "13.4": ("Done", "{DESIGN.md::^name: Focal Enterprises}"),
    "13.6": ("Done", "Hero is the largest type on the page ({DESIGN.md::Order of size})"),
    "13.8": ("Done", "{src/pages/index.astro::Steel, oils and tools, quoted on WhatsApp today}"),
    "13.12": ("Done", "Detector: 0 findings on rendered production pages ({scripts/detect-rendered.sh::Blocking: any finding})"),
    "13.13": ("Done", "{src/styles/base.css::@function --concentric}"),
    "13.17": ("Done", "Gradual ease-back in CSS too: {src/styles/base.css::--t: clamp}"),
    "13.19": ("Done", "the private project record"),
    "13.22": ("Done", "{src/styles/base.css::text-box: trim-both}"),
    "13.24": ("Done", "Only the form loads something: {src/components/EnquiryForm.astro::data-state=\"sending\"}"),
    "13.25": ("Done", "Press, menu, panel, send only; nothing animates on frequent actions"),
    # 14. Interaction details
    "14.2": ("Done", "{scripts/photos.mjs::Placeholder: the photo's average colour}"),
    "14.5": ("Done", "CSS transitions and view transitions only: {src/styles/base.css::\\.btn:active}, {src/scripts/site.ts::startViewTransition}"),
    "14.6": ("Done", "{src/styles/base.css::\\.hit::after}"),
    "14.9": ("N/A", "Nothing nests in the phone menu"),
    "14.10": ("Done", "{src/scripts/site.ts::Idempotency-Key}"),
    # 16. Added rows
    "16.2": ("Done (review)", "Copy in plain Indian English; copy-lint run in the Home PR"),
    "16.11": ("Done", "One e-mail, no retry: {worker/index.ts::const sent = await sendMail}"),
    "16.12": ("Done", "{src/styles/tokens.css::Source of truth: DESIGN.md}; {src/pages/styleguide.astro::The system lives in}"),
    "16.13": ("Done", "typeset, bolder, polish run; outputs in the PR"),
    "16.14": ("Done", "{src/styles/base.css::\\.hit::after}"),
    "16.15": ("Done (hidden)", "{src/components/Footer.astro::Find us on Google Maps}"),
    "16.16": ("Done", "{src/styles/base.css::Fixes the old rule}"),
    "16.17": ("Done", "{docs/modern-web-guidance.md::## Used}"),
    "16.18": ("Done", "{.github/workflows/ci.yml::blocking}"),
    "16.19": ("Done", "Detector clean on rendered pages ({scripts/detect-rendered.sh::Blocking: any finding})"),
    "16.20": ("Done", "{DESIGN.md::Nothing else is amber}"),
    "16.21": ("Done", "{src/data/home.ts::export const popularSizes}"),
    "16.22": ("Done", "Uttam removed as an old flyer brand (owner review checklist, 2026-12-08); four mills from {src/data/brands.json::Nalwa}"),
    "16.23": ("Done", "{src/data/home.ts::confirmed: false}"),
    "16.24": ("Done", "{src/components/Footer.astro::close-btn}"),
    "16.26": ("Done (by you)", "`checks` is required on `main` (you set it, 2026-12-07)"),
    # 17. Home design brief
    "17.1": ("Changed", "{.impeccable/surfaces/src-pages-index-astro.md::^WORLD:}; mono standards line ({src/data/home.ts::export const standardsLine}). The statement band and the orange enquiry wall were removed (Audit 2026-12-11 (user: lighter, one quote path))"),
    "17.2": ("Waiting on you", "Pipeline and manifest ready ({photos/manifest.json::\"slot\": \"hero\"}, {TEMP-PHOTOS.md::Temporary photos}); photo sites are blocked from this workspace, so the stand-ins are replaced when you attach the photos"),
    "17.3": ("Done", "Notes are code comments only: {src/components/HubHero.astro::Temporary photo \\(TEMP-PHOTOS.md\\)}"),
    "17.4": ("Done", "{scripts/photos.mjs::function grade}; text no longer sits on the hero photo (round 5b); one left scrim behind the hero text ({src/pages/index.astro::hx-photo::after})"),
    "17.5": ("Done", "{src/components/Photo.astro::formats=}, {src/components/Photo.astro::fetchpriority=}, {src/styles/photo-placeholders.css::ph-hero}"),
    "17.6": ("Done", "{src/lib/flags.ts::showUnconfirmed}; production build has none (detector run on it)"),
    "17.7": ("Changed", "The spec table left Home (user 2026-12-09) and the register left the steel pages (review 2026-12-12); each steel page carries a spec card ({src/components/SpecCard.astro::spec-rows})"),
    "17.8": ("Changed", "Audit 2026-12-11 (user: lighter, one quote path): no second form on Home; Send an enquiry opens the shared panel ({src/pages/index.astro::Prefer e-mail\\?}); WhatsApp and Call in the hero and phone bar"),
    "17.9": ("Done", "{DESIGN.md::^version: alpha}"),
    "17.10": ("Done", "{scripts/check-contrast.mjs::AAA}"),
    "17.11": ("Done", "{DESIGN.md::Checked before choosing}"),
    "17.12": ("Done", "{src/styles/tokens.css::Space: 8px base}, {src/styles/tokens.css::--section:}"),
    "17.13": ("Done", "Superseded by the unslop pass (2026-12-11): grain removed as trend decoration; {src/styles/base.css::.on-dark {}"),
    "17.14": ("Done", "{DESIGN.md::^## Components}; built in {src/styles/base.css::^\\.btn-ghost}, {src/styles/base.css::^\\.chip}"),
    "17.15": ("Done", "the private project record"),
    "17.16": ("Done", "Outputs and changes listed in the Home PR description; tests {tests/pages.spec.ts::nothing moves on load or on scroll}"),
    "17.17": ("Skipped (doesn't fit)", "UNISAL via hotgaze needs PyTorch with its CUDA libraries from PyPI, about 2.2 GB; without them it won't import. Over your 1 GB cap, so skipped; hosted trial on the finished page instead"),
    "17.18": ("Done", "{scripts/record-motion.mjs::hero load, menu open}; output `screenshots/review/home-motion.mp4`"),
    "17.19": ("Done (session)", "Direction, copy and decisions in the main thread; checks by Sonnet reviewers in parallel; link collection by Haiku (session log; not a repo artifact)"),
    # 18. Round 2
    "18.1": ("Done", "{src/data/brands.json::\"name\": \"Ojasvi\"}; no old brand left in `src/` (checked by `grep`)"),
    "18.2": ("Done", "{src/data/categories.ts::export const categories}; {src/data/brands.json::One line per brand}"),
    "18.3": ("Done", "{src/components/BrandsWeStock.astro::brandsIn\\(slug}; used by {src/pages/tools/[category].astro::<BrandsWeStock}"),
    "18.4": ("Done", "{src/pages/tools/[category].astro::title=}: category name only; brands live in data"),
    "18.5": ("Done", "{src/data/brands.json::logo: true only once}"),
    "18.6": ("Done", "{src/components/BrandsWeStock.astro::Holds its shape}"),
    "18.7": ("Done", "{src/data/categories.ts::search: \"welding consumables dealer in India\"}"),
    "18.8": ("Done", "{src/data/home.ts::Brand names live only on each}"),
    "18.9": ("Done", "{src/data/categories.ts::held: true}"),
    "18.10": ("Done", "Pagefind 1.6.0, built after the site ({package.json::pagefind --site dist}); hero box on desktop {src/pages/index.astro::class=\"hx-search\"}; {src/scripts/site.ts::function setupSearch}; no-JS page {src/pages/search/index.astro::Or browse}"),
    "18.11": ("Done", "{src/data/home.ts::export const credentials}"),
    "18.12": ("Done", "{src/components/AskBuilder.astro::Tell us what you need}; quote via the enquiry form {src/components/EnquiryForm.astro::<form}"),
    "18.13": ("Done", "{src/pages/index.astro::What are you working on?}"),
    "18.14": ("Done", "{src/components/SpecsBar.astro::figures from}"),
    "18.15": ("Done", "{src/lib/enquiry.ts::export const INTENTS}; form {src/components/EnquiryForm.astro::What is this about}"),
    "18.16": ("Done", "{src/components/SpecsBar.astro::Real numbers are in the HTML}"),
    "18.17": ("Later", "MS plates PR (MTC and BIS section)"),
    "18.18": ("Later", "When the owner sends documents (to-confirm item 42)"),
    "18.19": ("Later", "When the owner sends a brochure (item 43)"),
    "18.20": ("Later", "Contact PR, with the godown's Maps pin"),
    "18.21": ("Later", "When the owner records it (item 44)"),
    "18.22": ("Later", "Guides phase (the private project record)"),
    "18.23": ("Later", "Only with real customers' permission"),
    "18.24": ("Later", "When dealer status is confirmed (item 35)"),
    "18.25": ("Done", "the private project record; link checker in CI ({package.json::check:links})"),
    "18.26": ("Done", "the private project record"),
    "18.27": ("Superseded", "Round 3 replaced the figures with things to check; rows wait for the owner, preview shows them grey ({src/pages/index.astro::Rows only for what's confirmed})"),
    "18.28": ("Done", "phone hero is headline, search and one WhatsApp button ({src/pages/index.astro::hx-wa}); the builder has its own band ({src/pages/index.astro::<AskBuilder />})"),
    "18.29": ("Done", "{src/pages/index.astro::rgb\\(11 14 18 / 0.86\\)}: phone scrim from the bottom"),
    "18.30": ("Changed", "Phone spec rows left Home (user 2026-12-09); steel pages use the spec card rows: {src/components/SpecCard.astro::spec-rows}"),
    "18.31": ("Changed", "Audit 2026-12-11 (user: lighter, one quote path): the form lives in the shared panel and on Contact ({src/pages/contact/index.astro::contact-form-title}); {src/components/EnquiryForm.astro::gap: var\\(--s-4\\);}"),
    "18.32": ("Done", "{src/components/ContactActions.astro::the primary action}; Directions {src/components/Footer.astro::b.mapsUrl &&}"),
    "18.33": ("Done", "{docs/brief-checklist.md::taste-skill rules we overrode}"),
    "18.34": ("Later", "After the real photos (hosted trial, e.g. Attention Insight)"),
    "18.35": ("Done", "Six free-licence photos with two spares each, recorded in {TEMP-PHOTOS.md::Replace before launch}; one grade with per-photo dials ({scripts/photos.mjs::Two per-photo dials}); only the graded 2400 px masters are committed"),
    "18.36": ("Done", "{scripts/check-photo-contrast.mjs::Measured text contrast over photos}: 115 elements, 0 failures; blocking in CI ({.github/workflows/ci.yml::Text contrast over photos})"),
    "18.37": ("Done", "Checked per slot at 390 and 1280; hero photo crop {src/pages/index.astro::object-position: 50% 70%}"),
    "18.38": ("Done", "{src/components/Footer.astro::Photos whose licence asks for a visible credit}"),
    # 19. Round 3
    "19.1": ("Done", "{.claude/skills/adhd/SOURCE.md::commit 2323530f91cf9e2a490ba6c77bf6c34fbdb402dc}; register {.claude/skills/README.md::Divergent ideation}"),
    "19.2": ("Done", "5 isolated lenses (game design, inversion, markets, remove the assumption, 10-year-old), 30 ideas, critic and 3 deepened picks; result in PR #4"),
    "19.3": ("Done", "{src/components/AskBuilder.astro::Material short\\? Send us the size.}; message {src/lib/ask.ts::export function askText}; unit test {tests/unit/rules.test.ts::asks, never claims}; browser test {tests/pages.spec.ts::Home builder}"),
    "19.4": ("Done", "{src/data/home.ts::export const jobs}"),
    "19.5": ("Done", "{src/data/home.ts::export const checks}; {src/pages/index.astro::Who you are buying from}"),
    "19.6": ("Done", "{src/lib/business.ts::export function shareAddressHref}; share sheet {src/scripts/site.ts::Send to your driver}"),
    "19.7": ("Done", "Gate OPEN after 3 rounds; every open FAIL and why in PR #4; polish fixes in {src/scripts/site.ts::A picked chip can be un-picked}"),
    "19.8": ("Waiting on owner", "the private project record"),
    "20.1": ("Done", "Personas and saliency heatmaps reported in chat and in PR #4 (Round 4); ledger in the private project record"),
    "20.2": ("Done", "Figma file TTgn3XIQxjQhH41cjaaKdK, sections A, B, C; choice recorded in the private project record"),
    "20.3": ("Done", "{src/styles/tokens.css::--brass}; pairs {scripts/check-contrast.mjs::brass}"),
    "20.4": ("Done", "{src/components/ContactActions.astro::the primary action}; header {src/components/Header.astro::whatsappHref}"),
    "20.5": ("Changed", "The stock register was removed (review 2026-12-12); asks go through the WhatsApp buttons and the bar"),
    "20.6": ("Done", "live, dimensions only {src/components/BeamGauge.astro::Weights and stock are confirmed on enquiry}; data and sources {src/data/ismb.ts::IS 808:1989}; tests {tests/unit/ismb.test.ts::ISMB}"),
    "20.7": ("Done", "Yard lights cut (owner, 2026-12-08); the round-6 standards scroll and statement band are gone from Home (audit 2026-12-11); stamp only after the user taps Ask; beam redraw 240 ms on tap only ({src/components/BeamGauge.astro::byPointer &&}); no page-wide crossfade ({src/styles/base.css::view-transition-name: none})"),
    "20.8": ("Done", "{src/scripts/site.ts::function weakDevice}"),
    "20.9": ("Done", "Phone page shortened; spacing {src/styles/tokens.css::64px on phones}"),
    "20.10": ("Done", "Ledger rule in the private project record"),
    "20.11": ("Partly done", "Gauge live with IS 808 dimensions only; weights wait for the owner's table. {src/components/BeamGauge.astro::The owner confirms}"),
    "20.12": ("Done", "{package.json::pagefind --site dist}; {src/pages/index.astro::class=\"hx-search\"}; {src/components/AskBuilder.astro::Look up a size or grade}"),
    "20.13": ("Done", "{src/data/home.ts::export const mtcFaq}; schema {src/pages/steel/ms-plates/index.astro::FAQPage}"),
    "20.14": ("Done", "{src/pages/llms.txt.ts::export const GET}"),
    "20.15": ("Done", "{src/components/BrandsWeStock.astro::We stock:}; data field {src/data/categories.ts::stock: string}"),
    "20.16": ("Done", "{src/pages/index.astro::hx-wa}; test {tests/pages.spec.ts::the hero button jumps to it}"),
    "20.17": ("Not used", "Not installed or run on this project; nothing on the site claims it"),
    "20.18": ("Done", "{src/styles/base.css::font-family: \"Manrope\"}; tokens {src/styles/tokens.css::--font-display: \"Archivo\"}"),
    "20.19": ("Done", "{src/components/AskBuilder.astro::Tell us what you need}; {src/components/EnquiryForm.astro::Please enter a 10-digit mobile number or a landline}"),
    "20.20": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): all scroll effects removed, the steel-page register rows included"),
    "20.21": ("Changed", "The drawn steel outlines left Home with the standards poster (Audit 2026-12-11 (user: lighter, one quote path))"),
    "20.22": ("Changed", "Review 2026-12-12 (user rule: no motion on scroll; motion only as feedback): the line-by-line heading reveal was removed"),
    "20.23": ("Done", "{src/components/WhatsAppFloat.astro::data-wa-float}"),
    "20.24": ("Done", "{src/components/FilterChips.astro::data-filters}; steel {src/components/FamilyList.astro::Filter by standard}; tools {src/pages/tools/index.astro::Filter by brand}"),
    "20.25": ("Done", "{src/data/home.ts::export const popularSizes}"),
    "17.20": ("Next", "Judged on the real-photo screenshots; the critique's verdict on stand-ins was \"not yet\""),
}

def main() -> None:
    check = "--check" in sys.argv
    text = CHECKLIST.read_text(encoding="utf-8")
    out = text
    for rid, (status, note) in ROWS.items():
        rx = re.compile(r"^(\| " + re.escape(rid) + r" \| [^|]*\| )([^|]*)(\| )(.*)( \|)$", re.M)
        m = rx.search(out)
        if not m:
            raise SystemExit(f"row {rid} not found")
        out = out[: m.start()] + f"{m.group(1)}{status} | {fill(note)} |" + out[m.end():]
    if MISSING:
        raise SystemExit("proof patterns not found:\n  " + "\n  ".join(MISSING))
    if check:
        if out != text:
            raise SystemExit("docs/brief-checklist.md is stale: run python3 -I scripts/checklist_proof.py")
        print("checklist proof up to date")
        return
    CHECKLIST.write_text(out, encoding="utf-8")
    print(f"updated {len(ROWS)} rows")

if __name__ == "__main__":
    main()
