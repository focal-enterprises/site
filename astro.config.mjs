// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { rm } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Production builds (PUBLIC_SHOW_UNCONFIRMED not "true") ship without the style
// guide; preview builds keep it for review (review 2026-12-12).
const PREVIEW = process.env.PUBLIC_SHOW_UNCONFIRMED === "true";

// Pages that must never appear in the sitemap (they are also noindex). The steel
// and tools hubs and the four range pages are indexable and listed (review
// 2026-12-12: they were linked everywhere, carried no noindex, yet were left out).
// The render-blocking view-transition script Base.astro inlines in <head>. Astro
// does not hash is:inline scripts, so its hash is added here from the file itself.
const VT_HEAD_HASH = `sha256-${createHash("sha256").update(readFileSync(new URL("./src/scripts/view-transition-head.js", import.meta.url), "utf8")).digest("base64")}`;

const NOT_IN_SITEMAP = [
  "/styleguide/",
  "/404/",
  "/enquiry-sent/",
  "/enquiry-not-sent/",
  "/search/",
];

export default defineConfig({
  // One canonical host. Bare domain and http:// redirect here at Cloudflare.
  site: "https://www.focalenterprises.com",
  trailingSlash: "always",
  build: {
    format: "directory",
    // Small site: inline CSS so the first paint needs no extra request.
    inlineStylesheets: "always",
  },
  // Static HTML. The enquiry Worker (worker/index.ts) runs only for /api/*.
  output: "static",
  // Astro 7's default ('jsx') drops spaces between inline elements, e.g. text
  // before a link. Lossless compression keeps them.
  compressHTML: true,
  // No src/fetch.ts request pipeline on a static site.
  fetchFile: null,
  prefetch: false,
  // No code blocks on this site; Shiki's inline styles would break the CSP.
  markdown: { syntaxHighlight: false },
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  security: {
    // Astro writes a CSP <meta> with hashes of every script and style it emits.
    // Header-only directives (frame-ancestors etc.) live in public/_headers.
    csp: {
      algorithm: "SHA-256",
      directives: [
        "default-src 'self'",
        // Turnstile on the enquiry form (Cloudflare, user 2026-12-08).
        "frame-src https://challenges.cloudflare.com",
        "img-src 'self' data:",
        "font-src 'self'",
        // Cloudflare Web Analytics beacon reports here.
        "connect-src 'self' https://cloudflareinsights.com https://challenges.cloudflare.com",
      ],
      scriptDirective: {
        // 'wasm-unsafe-eval': Pagefind's static search runs as WebAssembly (no eval of JS).
        resources: ["'self'", "'wasm-unsafe-eval'", "https://static.cloudflareinsights.com", "https://challenges.cloudflare.com"],
        hashes: [/** @type {`sha256-${string}`} */ (VT_HEAD_HASH)],
      },
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !NOT_IN_SITEMAP.includes(path);
      },
    }),
    {
      name: "focal:drop-styleguide-in-production",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          if (!PREVIEW) await rm(new URL("styleguide/", dir), { recursive: true, force: true });
        },
      },
    },
  ],
});
