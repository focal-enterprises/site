// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Pages that must never appear in the sitemap (they are also noindex).
// "/" is listed only while the home page is a groundwork placeholder;
// the Home page pull request removes it.
const NOT_IN_SITEMAP = ["/", "/styleguide/", "/404/"];

export default defineConfig({
  // One canonical host. Bare domain and http:// redirect here at Cloudflare.
  site: "https://www.focalenterprises.com",
  trailingSlash: "always",
  build: {
    format: "directory",
    // Small site: inline CSS so the first paint needs no extra request.
    inlineStylesheets: "always",
  },
  // Static HTML only. The enquiry Worker is added separately (Contact page PR).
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
        "img-src 'self' data:",
        "font-src 'self'",
        // Cloudflare Web Analytics beacon reports here.
        "connect-src 'self' https://cloudflareinsights.com",
      ],
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com"],
      },
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !NOT_IN_SITEMAP.some((path) => new URL(page).pathname === path),
    }),
  ],
});
