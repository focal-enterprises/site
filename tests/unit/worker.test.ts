// Unit tests for the enquiry Worker (worker/index.ts): node --test tests/unit/
// fetch and caches.default are stubbed; no network, no real details.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../../worker/index.ts";
import { MAX_BODY, MAX_TOKEN, TURNSTILE_ACTION } from "../../worker/limits.ts";

type Call = { url: string; init?: RequestInit };
let calls: Call[] = [];
let mailOk = true;
let verify: { status: number; body: Record<string, unknown> } = { status: 200, body: {} };
const store = new Map<string, Response>();

beforeEach(() => {
  calls = [];
  mailOk = true;
  verify = { status: 200, body: { success: true, hostname: "example.test", action: TURNSTILE_ACTION } };
  store.clear();
  (globalThis as any).caches = {
    default: {
      match: async (r: Request) => store.get(r.url),
      put: async (r: Request, res: Response) => void store.set(r.url, res),
    },
  };
  (globalThis as any).fetch = async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("siteverify")) return new Response(JSON.stringify(verify.body), { status: verify.status });
    if (String(url).includes("zoho")) return new Response("{}", { status: mailOk ? 200 : 500 });
    throw new Error("unexpected fetch " + url);
  };
});

const limiter = { limit: async () => ({ success: true }) };
const liveEnv = (over: Record<string, unknown> = {}) =>
  ({
    ENQUIRY_MODE: "live",
    TURNSTILE_SECRET: "test-secret",
    ZEPTOMAIL_TOKEN: "test-token",
    MAIL_FROM: "website@example.test",
    MAIL_TO: "sales@example.test",
    ENQUIRY_LIMITER: limiter,
    ASSETS: { fetch: async () => new Response("asset") },
    ...over,
  }) as any;

// Made-up buyer: a reserved-for-fiction number range, no real person.
const fields = (over: Record<string, string> = {}) =>
  new URLSearchParams({
    name: "Test Buyer",
    phone: "9000000000",
    need: "Plates: 10 mm",
    "cf-turnstile-response": "tok",
    ...over,
  });

const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("https://example.test/api/enquiry", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json", "Idempotency-Key": "k-1", ...headers },
    // @ts-expect-error Node needs duplex for a streamed body
    duplex: "half",
  });

test("a failed send is not recorded, so the retry sends again", async () => {
  mailOk = false;
  const first = await worker.fetch(post(fields()), liveEnv());
  assert.equal(first.status, 502);
  mailOk = true;
  const retry = await worker.fetch(post(fields()), liveEnv());
  assert.equal(retry.status, 200);
  assert.deepEqual(await retry.json(), { ok: true });
  assert.equal(calls.filter((c) => c.url.includes("zoho")).length, 2);
});

test("a successful send is recorded: the double-tap is a duplicate and sends nothing", async () => {
  assert.equal((await worker.fetch(post(fields()), liveEnv())).status, 200);
  const again = await worker.fetch(post(fields()), liveEnv());
  assert.deepEqual(await again.json(), { ok: true, duplicate: true });
  assert.equal(calls.filter((c) => c.url.includes("zoho")).length, 1);
});

test("a body over 16 KB with no Content-Length is cut off while streaming", async () => {
  const big = new Uint8Array(MAX_BODY + 1).fill(97);
  const stream = new ReadableStream({
    start(c) {
      for (let i = 0; i < big.length; i += 1024) c.enqueue(big.subarray(i, i + 1024));
      c.close();
    },
  });
  const r = await worker.fetch(post(stream), liveEnv());
  assert.equal(r.status, 413);
  assert.equal(calls.length, 0);
});

test("a declared Content-Length over 16 KB is refused before reading", async () => {
  const r = await worker.fetch(post("x=1", { "Content-Length": String(MAX_BODY + 1) }), liveEnv());
  assert.equal(r.status, 413);
});

test("Turnstile: a token for another action is refused", async () => {
  verify.body = { success: true, hostname: "example.test", action: "login" };
  const r = await worker.fetch(post(fields()), liveEnv());
  assert.equal(r.status, 403);
});

test("Turnstile: a token over 2048 characters is refused without calling siteverify", async () => {
  const r = await worker.fetch(post(fields({ "cf-turnstile-response": "a".repeat(MAX_TOKEN + 1) })), liveEnv());
  assert.equal(r.status, 403);
  assert.equal(calls.length, 0);
});

test("Turnstile: a non-2xx siteverify answer is refused, and the call carries a timeout signal", async () => {
  verify = { status: 500, body: { success: true, hostname: "example.test", action: TURNSTILE_ACTION } };
  const r = await worker.fetch(post(fields()), liveEnv());
  assert.equal(r.status, 403);
  const sv = calls.find((c) => c.url.includes("siteverify"));
  assert.ok(sv?.init?.signal instanceof AbortSignal);
});

test("a thrown error answers 502 JSON, not Cloudflare's error page", async () => {
  (globalThis as any).fetch = async () => {
    throw new TypeError("network down");
  };
  const r = await worker.fetch(post(fields()), liveEnv());
  assert.equal(r.status, 502);
  assert.equal((await r.json()).ok, false);
});

test("a thrown error answers a 303 to the not-sent page for a plain form post", async () => {
  (globalThis as any).fetch = async () => {
    throw new TypeError("network down");
  };
  const r = await worker.fetch(post(fields(), { Accept: "text/html" }), liveEnv());
  assert.equal(r.status, 303);
  assert.match(r.headers.get("Location") || "", /\/enquiry-not-sent\/$/);
});

test("live mode without the rate limiter answers 503 and sends nothing", async () => {
  const r = await worker.fetch(post(fields()), liveEnv({ ENQUIRY_LIMITER: undefined }));
  assert.equal(r.status, 503);
  assert.equal(calls.length, 0);
});

test("JSON answers carry nosniff and a Referrer-Policy", async () => {
  const r = await worker.fetch(post(fields()), liveEnv());
  assert.equal(r.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(r.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(r.headers.get("Cache-Control"), "no-store");
});

test("CSP reports: logged as directive and origin only, answered 204", async () => {
  const logged: string[] = [];
  const warn = console.warn;
  console.warn = (m: string) => void logged.push(m);
  try {
    const report = [{ type: "csp-violation", body: { effectiveDirective: "frame-ancestors", blockedURL: "https://evil.example/path?x=secret" } }];
    const r = await worker.fetch(
      new Request("https://example.test/api/csp-report", { method: "POST", body: JSON.stringify(report), headers: { "Content-Type": "application/reports+json" } }),
      liveEnv(),
    );
    assert.equal(r.status, 204);
    assert.deepEqual(logged, ["[csp] frame-ancestors https://evil.example"]);
  } finally {
    console.warn = warn;
  }
});
