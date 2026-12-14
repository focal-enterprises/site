// Unit tests for the shared rules: node --test tests/unit/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { concentric } from "../../src/lib/radius.ts";
import { normalisePhone, normaliseSizes, validate } from "../../src/lib/enquiry.ts";

test("concentric: inner = outer − border − padding, floored at half the outer", () => {
  assert.equal(concentric({ outer: 12, border: 1, padding: 4, own: 4 }), 7);
  assert.equal(concentric({ outer: 12, border: 1, padding: 8, own: 4 }), 6);
});
test("concentric: eases back to its own radius between 1× and 2× the outer padding", () => {
  assert.equal(concentric({ outer: 12, border: 1, padding: 12, own: 4 }), 6);
  assert.equal(concentric({ outer: 12, border: 1, padding: 18, own: 4 }), 5);
  assert.equal(concentric({ outer: 12, border: 1, padding: 24, own: 4 }), 4);
});
test("concentric: every CSS fallback written before --concentric() matches radius.ts", () => {
  const files = ["src/components/Header.astro", "src/pages/styleguide.astro"];
  for (const f of files) {
    const css = readFileSync(f, "utf8");
    for (const m of css.matchAll(/border-radius:\s*([\d.]+)px;\s*border-radius:\s*--concentric\((\d+),\s*(\d+),\s*(\d+),\s*(\d+)\)/g)) {
      const [, fallback, outer, padding, border, own] = m.map(Number);
      const want = concentric({ outer, padding, border, own });
      assert.ok(Math.abs(fallback - want) < 0.01, `${f}: fallback ${fallback}px, formula gives ${want}px`);
    }
  }
});

test("Postel: phones with spaces, dashes, +91, 0 or 91 all normalise", () => {
  for (const p of ["+91 79999 91327", "79999-91327", "07999991327", "917999991327", "(+91) 79999 91327"]) {
    assert.equal(normalisePhone(p), "+917999991327", p);
  }
  assert.equal(normalisePhone("0755 4009873"), "+917554009873"); // Bhopal landline
  assert.equal(normalisePhone("12345"), null);
  assert.equal(normalisePhone("+44 20 7946 0958"), null);
});
test("Postel: sizes written any way come out the same", () => {
  assert.equal(normaliseSizes("12mm"), "12 mm");
  assert.equal(normaliseSizes("12 MM plate"), "12 mm plate");
  assert.equal(normaliseSizes("2500x6300"), "2500 × 6300");
  assert.equal(normaliseSizes("10mm  2500 X 6300"), "10 mm 2500 × 6300");
});
test("validate: names the fields that are missing", () => {
  assert.deepEqual(validate({ name: "", phone: "1", need: "" }).errors, ["name", "phone", "need"]);
  const ok = validate({ name: "Ravi", phone: "9000000000", need: "12mm plate", whatsapp: "yes" });
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.enquiry?.phone, "+919000000000");
  assert.equal(ok.enquiry?.need, "12 mm plate");
});

import { askText, askHrefFor } from "../../src/lib/ask.ts";

test("the builder's WhatsApp message asks, never claims", () => {
  const t = askText({ item: "Plates", details: " 16 mm,  2500 × 6300 ", needBy: "Today", job: "a fabrication job" });
  assert.equal(
    t,
    "Hello, I'm enquiring from your Home page.\nFor a fabrication job.\nI need: Plates: 16 mm, 2500 × 6300\nRequired by: today\nPlease confirm availability and the MTC.",
  );
  assert.equal(askText({}), "Hello, I'm enquiring from your Home page.\nI need: ");
  assert.match(askHrefFor("+917999991327", { item: "Plates" }), /^https:\/\/wa\.me\/917999991327\?text=Hello%2C/);
});

test("validate: a name or page with line breaks becomes one line (no header or subject injection)", () => {
  const { enquiry } = validate({ name: "Ravi\r\nBcc: x@example.com", phone: "9000000000", need: "12 mm plate", page: "MS\nplates" });
  assert.equal(enquiry?.name, "Ravi Bcc: x@example.com");
  assert.equal(enquiry?.page, "MS plates");
});

test("validate: e-mail is optional, trimmed and lower-cased; a malformed one is an error", () => {
  const base = { name: "Ravi", phone: "9000000000", need: "12 mm plate" };
  assert.equal(validate(base).enquiry?.email, "");
  assert.equal(validate({ ...base, email: " Buyer@Example.COM " }).enquiry?.email, "buyer@example.com");
  assert.deepEqual(validate({ ...base, email: "not-an-address" }).errors, ["email"]);
});
