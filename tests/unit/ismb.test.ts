import { test } from "node:test";
import assert from "node:assert/strict";
import { ismb } from "../../src/data/ismb.ts";

test("ISMB: 14 sections, all values positive", () => {
  assert.equal(ismb.length, 14);
  for (const s of ismb) {
    for (const k of ["h", "b", "tf", "tw", "weight"] as const) assert.ok(s[k] > 0, `${s.size} ${k}`);
    assert.equal(s.h, s.size);
    assert.ok(s.tf > s.tw, `${s.size}: flange thicker than web`);
    assert.ok(s.b < s.h, `${s.size}: flange narrower than depth`);
  }
});
test("ISMB: depth and weight increase with size", () => {
  for (let i = 1; i < ismb.length; i++) {
    assert.ok(ismb[i].h > ismb[i - 1].h);
    assert.ok(ismb[i].weight > ismb[i - 1].weight);
  }
});
test("ISMB: spot-check ISMB 200 (IS 808:1989)", () => {
  const s = ismb.find((x) => x.size === 200)!;
  assert.deepEqual([s.h, s.b, s.tf, s.tw, s.weight], [200, 100, 10, 5.7, 24.2]);
});
