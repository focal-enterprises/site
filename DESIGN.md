---
version: alpha
name: Focal Enterprises — Night Yard
description: A Bhopal steel stockyard after hours. Dusk-tinted steel photographs, night grounds, a bone-paper stock register, brass hairlines and stencilled standards, condensed poster headlines, and one sodium-amber accent for asking (WhatsApp first).
colors:
  graphite: "#0B0E12"
  graphite-raised: "#161C24"
  navy: "#111A26"
  steel-100: "#E3E7EA"
  steel-400: "#8E96A0"
  steel-600: "#56616A"
  white: "#FFFFFF"
  sodium-amber: "#F0A64B"
  sodium-amber-press: "#D98F2F"
  brass: "#C9A35A"
  bone: "#EFE8DA"
  paper: "#F7F2E7"
  ink: "#14110D"
  oxblood: "#7A1F1A"
  scrim: "rgba(11, 14, 18, 0.74)"
  stage: "rgba(11, 14, 18, 0.40)"
typography:
  stencil-hero:
    fontFamily: Manrope
    fontSize: 132px
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: 0em
  display:
    fontFamily: Manrope
    fontSize: 80px
    fontWeight: 780
    lineHeight: 0.92
    letterSpacing: -0.01em
    fontVariation: "'wdth' 62"
  heading:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: 740
    lineHeight: 1.0
    letterSpacing: -0.005em
    fontVariation: "'wdth' 68"
  figure:
    fontFamily: Manrope
    fontSize: 128px
    fontWeight: 780
    lineHeight: 0.9
    fontVariation: "'wdth' 62"
    fontFeature: "'tnum' 1"
  lead:
    fontFamily: Manrope
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.35
  poster:
    fontFamily: Manrope
    fontSize: 112px
    fontWeight: 780
    lineHeight: 0.88
    fontVariation: "'wdth' 62"
  title:
    fontFamily: Manrope
    fontSize: 44px
    fontWeight: 740
    lineHeight: 1.05
    fontVariation: "'wdth' 66"
  small:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
  data:
    fontFamily: IBM Plex Mono
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.01em
rounded:
  xs: 2px
  sm: 4px
  md: 8px
  lg: 12px
spacing:
  unit: 8px
  "1": 8px
  "2": 16px
  "3": 24px
  "4": 32px
  "6": 48px
  "8": 64px
  "12": 96px
  "16": 128px
  "20": 160px
  section: "clamp(96px, 12vw, 160px)"
  gutter: "clamp(20px, 5vw, 64px)"
motion:
  press:
    duration: 100ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  wipe:
    duration: 600ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  stagger:
    duration: 420ms
    delay: 50ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  menu-in:
    duration: 200ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  menu-out:
    duration: 140ms
    timingFunction: cubic-bezier(0.55, 0, 1, 0.45)
  popover-in:
    duration: 180ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  popover-out:
    duration: 126ms
    timingFunction: cubic-bezier(0.55, 0, 1, 0.45)
  expand:
    duration: 300ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
  collapse:
    duration: 210ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
  icon-swap:
    duration: 200ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  anticipation:
    duration: 80ms
    timingFunction: cubic-bezier(0.55, 0, 1, 0.45)
  success-hold:
    duration: 600ms
components:
  button-primary:
    backgroundColor: "{colors.marking-orange}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sm}"
    height: 52px
    padding: 0 24px
    typography: "{typography.label}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.sm}"
    height: 52px
  button-secondary-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    borderColor: "{colors.steel-400}"
    rounded: "{rounded.sm}"
    height: 52px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    height: 48px
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    borderColor: "{colors.steel-400}"
    rounded: "{rounded.xs}"
    typography: "{typography.data}"
    height: 32px
  card-counter:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: 32px
  spec-table:
    textColor: "{colors.graphite}"
    typography: "{typography.data}"
    borderColor: "{colors.steel-400}"
  proof-figure:
    textColor: "{colors.graphite}"
    typography: "{typography.figure}"
  form-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    borderColor: "{colors.graphite}"
    rounded: "{rounded.sm}"
    height: 52px
  action-bar:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.white}"
    height: 64px
  menu-panel:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
  footer:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.steel-100}"
---

# Focal Enterprises: Night Yard

> Audit fixes (2026-12-11/12, supersede older notes below where they differ): **lighter overall.** Light grounds lead: bone `#EFE8DA` and white bands alternate; paper `#F7F2E7` is the quiet ground and card colour (`.on-quiet` is paper now; the cool `steel-100` is never a band, only light text on dark and pressed states). Full-dark bands are the hero photo (with its scrim) and the footer only; the WhatsApp ask is one graphite card on bone. **Type:** the hero h1 is the largest type on Home (40 px at 390, about 64 px at 1280, 72 px cap); section h2 (`.display`, `--text-display`) runs 30 → 48 px. Three weights: 800 for h1 only (wide Archivo: hero and page titles), 600 for h2/h3 (Manrope), labels and buttons, 400 for reading. **Home:** steel is the first, larger range tile with the four other ranges beside it (desktop) or two by two under it (phones); range names sit under their photos on paper, no scrim. One quote path: the WhatsApp ask builder; the enquiry form opens from a "Prefer e-mail?" link (the shared panel). The same-day promise appears once in the hero and once at the ask. Phone numbers carry their use from `business.json` (Calls and WhatsApp, Sales, Office landline). Orange stays on actions only, the contact page's Send included.

> Round 6 (2026-12-08): **Manrope** replaces Archivo, IBM Plex Sans and Saira Stencil One (the owner's partner chose it; it has ₹ and tabular figures). IBM Plex Mono stays for sizes, grades and codes. No all-caps headings. Corners are soft (6/12/16/24 px, pills for buttons and chips). Scroll effects on capable devices only: hero steel drift, a pinned standards section, a godown photo zoom, and headings and tiles that slide in. Copy is formal, easy Indian English.

> Round 4 (2026-12-07). The owner chose direction C, "Night Yard", with direction A's painted standards marks and direction B's stock register. The sections below that still say "marking orange" describe the same role now filled by sodium amber; the tables in **Colors** are current.

## Night Yard in one page

- **Hero:** bone ground; the headline in Manrope 800, sentence case; plate and beam cut-outs on a tight contact shadow; the WhatsApp builder beside it as a rounded graphite card (round 5b–7). The older dusk-lift hero was cut.
- **Stock register:** bone paper, a double oxblood rule, ruled rows, Plex Mono details. Every line has one Ask; on rich devices Ask presses a "Sent to Focal" stamp (220 ms). On phones the item name is the range link and Ask is the only button.
- **Beam gauge (preview only until the owner confirms the table):** navy ground, an ISMB section drawn to one true scale, IS 808 dimensions, and an Ask for that size.
- **Why buy here:** the godown photograph full bleed with one heading and one line; the standards sit in their own pinned poster section above, with section outlines drawing as each standard arrives (rich devices only, 170vh).
- **Accent:** sodium amber is the only action colour: WhatsApp and other primary buttons, the enquiry wall, focus on night. Brass is never a button and never text on light.
- **Tiers:** `html[data-tier]` is `base` on weak devices (reduced motion, Save-Data, 2G/3G, ≤2 GB memory, ≤2 cores) and `rich` otherwise. Base gets the same content and every action; rich adds the stamp animation and the gauge's eased redraw. The CSS-only moments follow reduced motion, not the tier.
- **Language:** plain Indian English. No Hindi lines, no dialogue copy.


## Overview

The site should feel like walking a well-run godown: big real steel, paint marks on plate edges, a register of what is held, and one orange mark where you ask. Heavy, precise, calm. A fabricator on a cheap Android phone should think "these people are serious and they have the stock".

The base is **yard editorial**: full-bleed photographs, poster-size condensed headlines, graphite and white sections, one full orange section. Three things come from **mill stencil**, and only these: the stencil headline (hero only), the mono line of standards, and the orange marking-paint enquiry wall.

Every section carries one message, as apple.com does: one idea, a big headline, short copy, and room. The photographs and the steel lead; the interface stays quiet (Apple's deference).

References and what each gave us are kept in the private project record. The direction contract for the Home page is in `.impeccable/surfaces/`.

## Colors

```yaml
roles:
  ground-light: "{colors.white}"
  ground-quiet: "{colors.paper}"
  ground-dark: "{colors.graphite}"
  text-on-light: "{colors.graphite}"
  text-muted-on-light: "{colors.steel-600}"
  text-on-dark: "{colors.white}"
  text-muted-on-dark: "{colors.steel-400}"
  rule-on-light: "{colors.steel-400}"
  rule-on-dark: "{colors.steel-600}"
  accent: "{colors.marking-orange}"
  text-on-accent: "{colors.graphite}"
```

- **Graphite** `#0B0E12` is the night ground and the text colour on white. **Graphite-raised** `#161C24` carries cards and the phone bar. **Navy** `#111A26` is the gauge ground and the hero's dusk tint.
- **Bone** `#EFE8DA` and **paper** `#F7F2E7` are the register's ledger; **ink** `#14110D` is its text and **oxblood** `#7A1F1A` its rules and stamp.
- **Brass** `#C9A35A`: hairlines, figures and stencilled marks on night grounds only.
- **Sodium amber** `#F0A64B` (pressed `#D98F2F`) is the one action colour. Nothing else is amber: not links, not icons, not rules, not headings.
- **Steel greys** as before: `steel-100`, `steel-400` (text on night only), `steel-600` (muted text on white, steel-100 and bone).

Contrast, checked by `scripts/check-contrast.mjs` (WCAG 2.2):

| Text | Ground | Ratio | Passes |
|---|---|---|---|
| graphite | white | 19.3 | AAA |
| white | graphite | 19.3 | AAA |
| graphite | sodium amber | 9.5 | AAA |
| graphite | amber pressed | 7.3 | AAA |
| ink | bone | 15.4 | AAA |
| ink | paper | 16.9 | AAA |
| oxblood | bone | 8.5 | AAA |
| brass | graphite | 8.2 | AAA |
| brass | navy | 7.4 | AAA |
| white | navy | 17.5 | AAA |
| steel-400 | graphite | 6.5 | AA (AAA large) |
| steel-400 | navy | 5.9 | AA (AAA large) |
| steel-600 | white | 6.3 | AA (AAA large) |
| steel-600 | bone | 5.2 | AA (AAA large) |

Text on a photograph sits on the `scrim` gradient (graphite at 72% where the text is, fading to clear), never on the bare photo.

## Typography

| Role | Face | Where | Why |
|---|---|---|---|
| Display, headings and body | Manrope variable, 400–800 | Everything: hero (800, sentence case), headings (740), body (400/500), card specs (500, 15 px) | One family, chosen by the owner's partner in round 6. Has ₹ (latin-ext subset) and tabular figures; metric fallback "Manrope Fallback" stops layout shift |
| Data | IBM Plex Mono 400/500 | The sizes table and grade codes only | Card spec lines moved to Manrope (review, 2026-12-08) |

Checked before choosing (`fontTools`, 2026-12-07): Big Shoulders Stencil was rejected (no tabular figures), Sofia Sans Extra Condensed and Barlow Condensed were rejected (no ₹).

Scale (all in `src/styles/tokens.css`). Body is 18 px on desktop and 17 px on phones. Poster (the enquiry wall and hub titles) runs 44 → 112 px, always below the hero; titles (register and family names) 28 → 44 px; small 14 px; caption 13 px (phone-bar labels only); notes 12 px (preview-only). The hero is at least 4× body on desktop (119 px at 1280, 6.6×) and about 2.6× on phones (46 px at 390, 2.7×), capped at 132 px. Display headings run 40 → 80 px; headings 26 → 40 px; proof figures 48 → 128 px. Order of size, largest first: hero, figures, poster, display, heading, title. Manrope weights: 800 for the hero and the standards poster, 740 for headings, titles, brand and menu, 400/500 for body. Light text on graphite gets 1.6 leading, +0.01 em tracking and weight 420.

- Headings: `text-wrap: balance`. Body: `text-wrap: pretty`. Measure 60–68 characters.
- Tables and figures: tabular figures (`font-variant-numeric: tabular-nums`).
- Tracking tightens as size grows: −0.01 em on display, 0 on body, +0.01 em on small mono.
- No light weights. No all-caps labels except the stencil headline, which is a stencil. No italic accent word (dropped by decision).
- Sentence case everywhere else.

## Layout

```yaml
grid:
  columns: 12
  max-width: 1360px
  gutter: "{spacing.gutter}"
  section-padding: "{spacing.section}"
```

- 8 px base. Sections breathe: `clamp(96px, 12vw, 160px)` top and bottom. More space above a heading than below it.
- One message per section; most sections are about one screen tall on desktop.
- Equal left and right content edges; everything hangs from the same left line.
- Sections alternate grounds so the eye knows where one ends. Home: photo → bone → white → bone (the dark ask card) → white → bone → graphite footer.
- Phones: one column; the hero buttons hide because the phone action bar carries them; tables become stacked rows that keep their labels.

## Elevation & Depth

Depth comes from photographs and layering, not shadows. There are no drop shadows on cards or buttons. The only layered surfaces are the phone menu, the enquiry panel and the action bar; they sit over a 40% graphite stage (`stage`) or, for the action bar, on a solid graphite ground with a 1 px `steel-600` top rule.

Texture: dark sections carry a faint grain (`public/textures/grain.svg`, under 1 KB, `feTurbulence`) at 7% opacity. Light sections are flat.

## Shapes

Small radii suit steel: `xs` 2 px (chips), `sm` 4 px (buttons, fields), `md` 8 px (cards, photos), `lg` 12 px (menu and enquiry panels).

Nested corners follow one rule, built once as the CSS function `--concentric()` in `src/styles/base.css` and mirrored in `src/lib/radius.ts`:

- inner = outer − border − padding,
- never below half the outer radius,
- easing back to the inner element's own radius as the padding grows from 1× to 2× the outer radius.

Browsers without CSS `@function` get the precomputed value written just before it. No squircles (`corner-shape`), by decision.

Icons: one set (`src/components/Icon.astro`), 24 px grid, 1.75 px stroke, round caps and joins, at 20 or 24 px only.

## Motion & Micro-interaction

Motion is purposeful, brief, cancellable and optional (Apple HIG, Motion). Everything uses CSS transitions or view transitions, so it can be interrupted. Ease-out to enter, ease-in-out to move, ease-in to leave; never linear; no bounce anywhere.

| Where | What | Timing |
|---|---|---|
| Hero headline | Mask wipe, once per visit | 600 ms ease-out |
| Proof figures, counter cards, table rows | Stagger in as they enter the viewport | 50 ms apart, 420 ms ease-out |
| Counter cards | Follow-through: the card first, its text and chips 60 ms later | 60 ms offset |
| Enquire → enquiry panel | Same element expands along an arc (view transition) | 300 ms ease-in-out in, 210 ms out |
| Counter card → hub page | The photo grows into the page header (cross-document view transition) | 300 ms ease-in-out |
| Send | Anticipation: dips 2 px and darkens before the request | 80 ms |
| WhatsApp toggle knob | Squash and stretch while it travels | 200 ms |
| Enquiry sent | The tick holds, then the thank-you | 600 ms hold |
| Menu ↔ close icon | Blur crossfade | 200 ms; plain opacity with reduced motion |
| Phone menu, tooltips | Popover from scale 0.95 at the trigger | 180 ms in, 126 ms out |
| Open menu or panel | Stage the focus: 40% graphite over the rest | with the panel |
| Buttons, bar, menu links | Press state only | 100 ms |

Exits run at about 70% of their entrance. Frequent actions (the phone bar, menu links) get a press state and nothing else.

Reduced motion (`prefers-reduced-motion: reduce`): movement, scale and blur are dropped; opacity fades stay, at the same durations. Under reduced transparency the stage becomes solid.

## Voice & Content Strategy

- Plain Indian English. Short, specific, trade words buyers use: plate, sheet, beam, channel, angle, godown, MTC, cut to size.
- Headlines name the thing: "Steel plate in stock, Bhopal", "Popular sizes and grades", "Ask for a size".
- Actions say what happens: Enquire, WhatsApp us, Call, Send, See steel.
- Nothing is claimed that the owner hasn't confirmed. Unconfirmed facts carry a `data-unconfirmed` flag: shown with a dashed marker in preview builds, removed from production builds (`PUBLIC_SHOW_UNCONFIRMED`).
- No prices, no "best", no "leading", no "quality you can trust".

## Components

| Component | Notes |
|---|---|
| Button | Primary (orange, graphite text), secondary (white on photos and light grounds; outlined on graphite), ghost (text with underline on hover). 52 px tall, 48 px minimum; hit area extends 8 px past the visible edge (`::after` hit slop). Press: scale 0.97 + darken, 100 ms |
| Chip | Mono, 32 px tall, 1 px rule, `xs` radius. Groups of seven or fewer |
| Counter card | Full photo, scrim at the bottom, Archivo title, mono chips, "See steel →". The whole card is the link |
| Spec table | Mono, tabular figures, column rules, sticky header. Under 720 px it becomes stacked rows with each value's label kept. Seven rows or fewer |
| Proof figure | Archivo figure, Plex label under it, vertical rules between figures |
| Form field | 52 px, graphite 1.5 px border on white, label above, help text below, error text in graphite with an icon (never colour alone) |
| Phone action bar | WhatsApp, Call, Enquire in the thumb zone above the safe area; 64 px plus inset |
| Menu | Phone: a popover panel from the menu button. Desktop: four links plus Enquire in the header |
| Footer | Graphite. Name, address, phones, WhatsApp, Call, Enquire. Directions is coded and hidden until the godown's Maps pin exists |

## Do's and Don'ts

Do:
- Let the photograph carry the section; grade every photo the same way (cool shadows, warm highlights).
- Use mono for sizes, grades, standards and codes, and nowhere else.
- Keep one primary action per section.
- Mark anything unconfirmed, and keep it out of production.

Don't:
- Use a second accent, orange text on white, or white text on orange.
- Put shadows on cards, gradients as decoration, or glass on content.
- Use gears, sparks, hard hats, handshakes or other stock "industrial" clichés.
- Show a photo with another company's name, logo or signage.
- Use the stencil face anywhere but the hero headline.
- Add an italic accent word, all-caps eyebrows, numbered section markers or filler badges.
- Animate frequent actions, bounce anything, or animate blur under reduced motion.
- Use squircles.


## Round 7 review fixes (2026-12-08)
- Register: one intro line, no double rule; the fact passage closes the section; spec lines in Manrope 15 px ink; an eighth "Section or size not listed?" tile fills the desktop grid.
- Pinned standards shortened from 240vh to 170vh. Godown band: one heading.
- Hero plates re-cut from the sharp source by colour key (no matting smear); contact shadow tightened, the gap under the steel removed.
- Photos stay free-licence stand-ins from the internet (user, 2026-12-08: the owner is not asked for photos). New: coils (Pexels 37598393) and oil can (Pexels 4140940).
