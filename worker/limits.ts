/** Limits for the enquiry Worker (worker/index.ts), shared with its unit tests. */
/** A form with every field full is well under this; anything larger is not an enquiry. */
export const MAX_BODY = 16 * 1024;
/** Turnstile tokens are at most 2048 characters (Cloudflare's documented limit). */
export const MAX_TOKEN = 2048;
/** The form's widget sets data-action="enquiry"; a token made for another action is refused. */
export const TURNSTILE_ACTION = "enquiry";
/** Give up on siteverify after this long rather than hold the buyer's request open. */
export const VERIFY_TIMEOUT_MS = 10_000;
/** CSP violation reports (Reporting-Endpoints in public/_headers) are small; anything bigger is dropped. */
export const MAX_REPORT = 8 * 1024;
