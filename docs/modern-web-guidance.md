# Google modern-web-guidance: where each guide shaped the code

Guides retrieved with the pinned tool (`npx -y modern-web-guidance@1.0.3 retrieve <id>`, telemetry off) while building the Home pull request. The legacy-pattern scan runs in CI (`npm run check:legacy`).

## Used

| Guide | What it told us | File it shaped |
|---|---|---|
| `cross-document-transitions` | Opt in with `@view-transition { navigation: auto }` inside `prefers-reduced-motion: no-preference`, on every page | `src/styles/base.css` (View transitions block) |
| `consistent-cross-document-transitions` | Name morphing elements in CSS, never two of the same name on one page; keep render-blocking work small | `src/pages/index.astro` (`.counter-steel/tools .counter-photo`), `src/components/HubHero.astro` (`hub-steel`, `hub-tools`) |
| `improve-next-page-load-performance` | Speculation Rules as document rules with `moderate` eagerness; exclude URLs with side effects | `public/speculationrules.json`, `public/_headers` (`Speculation-Rules` header, which keeps the CSP strict) |
| `optimize-image-priority` | `fetchpriority="high"` on the LCP image only, never with `loading="lazy"`; lazy-load the rest without `fetchpriority="low"` | `src/components/Photo.astro` (`priority` prop) |
| `visually-stable-font-fallbacks` | `font-size-adjust` from the font, plus `size-adjust` / ascent / descent overrides as the fallback | `src/styles/base.css` (fallback `@font-face` rules, `font-size-adjust: cap-height from-font` on headings) |
| `optimize-preload-priority` | Preload only what the first screen needs | `src/layouts/Base.astro` (`headlineFont`: Saira on Home, Archivo on the hubs; body text relies on its metric-matched fallback, so no preload competes with the LCP photo) |
| `forms` | `<form>` with `action` and `method="post"`; labels above inputs with `for`/`id`; `aria-invalid` and described-by errors; never `type="button"` on submit; works without JS | `src/components/EnquiryForm.astro`, `src/scripts/site.ts` (`setupForms`) |
| `form-factor-adaptation` | Touch targets sized for fingers; keep clear of notches and system bars (`env(safe-area-inset-*)`); balance headings and prettify body text; label icon-only buttons | `src/components/ActionBar.astro`, `src/components/Header.astro` (menu button `aria-label`), `src/styles/base.css` |
| `accessibility` | Visible focus, skip link, landmarks, names for every control, errors not by colour alone | `src/layouts/Base.astro`, `src/styles/base.css` (`:focus-visible`), `EnquiryForm.astro` (error icon and text) |
| `dialog` | Modal `<dialog>` opened with `showModal()`; named with `aria-labelledby`; `closedby="any"`; the browser returns focus to the button | `src/components/EnquiryDialog.astro`, `src/scripts/site.ts` (`setupEnquiryPanel`) |
| `prevent-page-scroll-under-modal-dialog` | Stop the page scrolling behind the panel with `overscroll-behavior: contain` on the dialog and its backdrop, never `overflow: hidden` on `html` (my first version did that; fixed) | `src/components/EnquiryDialog.astro` |
| `declarative-dialog-popover-control` | `popovertarget` for the menu; `command="close"` / `commandfor` for the panel's close button | `src/components/Header.astro`, `src/components/EnquiryDialog.astro` |
| `animate-to-from-top-layer` | `overlay` and `display` in the transition list with `transition-behavior: allow-discrete` written separately; `@starting-style` for entry; transforms only without reduced motion | `src/components/Header.astro` (`.menu`), `src/components/EnquiryDialog.astro` (`.panel`, `::backdrop`) |
| `navigation-drawer` | Considered for the phone menu; a light-dismiss popover from the button fits four links better than a side drawer, so we took only its backdrop and dismissal advice | `src/components/Header.astro` |
| `natural-interactions` | Hover, press and focus feedback on every control; open disclosures from their trigger | `src/styles/base.css` (`.btn:active`), `Header.astro` (`transform-origin: top right`) |
| `scoped-component-transitions` | Read for the Enquire → panel morph; we use a document-level transition because the panel moves to the top layer | `src/scripts/site.ts` |

## Checked and not relevant here

`faster-spa-view-transitions` and `same-document-transitions` (not a single-page app), `hovercard`, `autofill-sign-in-form`, `autofill-sign-up-form` and `autofill-payment-form` (no accounts or payments), `autofill-address-form` (the form takes no address), `scrollspy`, `app-menus`, `viewport-aware-dropdowns` (no dropdowns), `lazy-load-video-and-audio` (no media).
