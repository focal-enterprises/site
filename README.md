# Focal Enterprises website

Static B2B site for Focal Enterprises, Bhopal: steel stockist and industrial supplier.
Plan of record: [Focal Enterprises website: plan for approval](https://claude.ai/artifact/Vt5jEQNLCDDrqZyZ2b1X6t).

## Stack

- **Astro 7**, fully static HTML (`output: "static"`), no client JavaScript unless a page needs it.
- **Cloudflare Workers static assets** for hosting (`wrangler.jsonc`), with security headers in `public/_headers`.
- The enquiry form (Contact page) will post to a small Worker that sends one plain-text e-mail to `sales@focalenterprises.com`. ERPNext reads that inbox. The site never calls ERPNext.
- Fonts: IBM Plex Sans (variable) and IBM Plex Mono, self-hosted under `public/fonts/` (SIL OFL), with metric-matched fallbacks so text doesn't shift while they load.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Build to `dist/` |
| `npm run ci` | Types, colour contrast, build, HTML validity, SEO basics, internal links |
| `npm run check:legacy` | Google Chrome's modern-web-guidance legacy-pattern scan (telemetry off) |
| `npx playwright test` | Serves `dist/` with Wrangler (real headers), then screenshots every page on a 360 px phone and a desktop, runs axe (WCAG 2.2 AA), and fails on console errors, CSP violations or sideways scrolling |
| `npx lhci autorun` | Lighthouse on simulated Slow 4G, 360 px phone; budgets in `lighthouserc.json` |

Locally, if Playwright can't download its browser, set `CHROME_PATH` to an installed Chrome.

## Where things live

- `src/data/business.json`: the **one record** for name, address, phones, e-mail and hours. The footer, contact page, structured data and every marketplace listing copy from it, word for word. `null` means waiting for the owner; nothing is guessed.
- `src/data/nav.ts`: menu items. A page appears in the menu, footer and phone bar only when it's marked `live`, so the site never links to a page that doesn't exist yet.
- `src/styles/tokens.css`: every colour, size, space, radius and timing. `scripts/check-contrast.mjs` checks the colour pairs against WCAG AA.
- `src/lib/radius.ts` and `.surface` / `.concentric` in `base.css`: concentric corner radii (inner = outer − border − padding, floored at half the outer).
- `src/lib/business.ts`: phone formatting and the WhatsApp link builder. Every WhatsApp link is pre-filled with the page it came from.
- `/styleguide/`: tokens and components on one page (noindex, not in the sitemap).

## Rules

- Work on a branch and open a pull request; `main` is protected.
- **No secrets in git.** Production secrets go in with `wrangler secret put`; local ones in `.dev.vars` (git-ignored).
- **No real customer data** anywhere: code, test data, screenshots or e-mails used in tests.
- Products: only what the owner has confirmed goes on the site as stocked.
- Every dated fact (standards, regulations, Google changes) is checked against its primary source before the site cites it.
- The domain, Cloudflare account and GitHub organisation belong to the business, with two-factor sign-in on each and a registrar lock on the domain.

## Fonts and icons

- `scripts/font-fallback-metrics.py` computes the fallback `size-adjust` and overrides in `base.css`. Re-run it only if the font changes (`pip install fonttools brotli`).
- `public/logo.svg` is the owner's logo, traced to vector from `docs/brand/logo-source.png` (black disc, ring, "fe" monogram), 12.8 KB.
- `public/favicon.svg` is the small-size version: the same disc and letters, enlarged, without the ring, whose hairlines vanish below about 48 px. `node scripts/make-icons.mjs` renders the PNG icons and `favicon.ico` from it.
