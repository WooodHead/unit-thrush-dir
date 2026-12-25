import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { unzipSync, strFromU8 } from "fflate";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { bySlug, estimateMonthly, items, pricedItems } from "../src/lib/catalog";
import { buildStorageWorkbook } from "../src/lib/workbook";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";

test("catalog has unique slugs and >= 140 verified self-storage tools", () => {
  assert.ok(items.length >= 140, `Expected >= 140 items, got ${items.length}`);
  assert.equal(new Set(items.map((it) => it.slug)).size, items.length);
  assert.ok(pricedItems.length >= 35, `Expected >= 35 modeled tools, got ${pricedItems.length}`);
});
test("every catalog item has matching local logo and preview image", () => {
  const root = path.resolve(import.meta.dirname, "..");
  for (const it of items) {
    assert.ok(fs.existsSync(path.join(root, "public/media/items/logos", `${it.slug}.png`)), `Missing logo: ${it.slug}`);
    assert.ok(fs.existsSync(path.join(root, "public/media/items/previews", `${it.slug}.jpg`)), `Missing preview: ${it.slug}`);
  }
});
test("Unit Trac per_unit enforces $30/facility minimum cleanly", () => {
  const ut = bySlug.get("unittrac"); assert.ok(ut);
  assert.equal(estimateMonthly(ut, { units: 20, facilities: 1, cycle: "monthly" }), 30);
  assert.equal(estimateMonthly(ut, { units: 90, facilities: 1, cycle: "monthly" }), 63);
  assert.equal(estimateMonthly(ut, { units: 500, facilities: 2, cycle: "annual" }), 350);
});
test("QuikStor per_unit enforces $295/facility cap cleanly", () => {
  const qs = bySlug.get("quikstor"); assert.ok(qs);
  assert.equal(estimateMonthly(qs, { units: 100, facilities: 1, cycle: "monthly" }), 100);
  assert.equal(estimateMonthly(qs, { units: 500, facilities: 1, cycle: "monthly" }), 295);
  assert.equal(estimateMonthly(qs, { units: 800, facilities: 2, cycle: "monthly" }), 590);
});
test("open source items estimate at $0 and carry clean SPDX licenses", () => {
  const oss = items.filter((it) => it.model === "oss"); assert.ok(oss.length >= 10);
  for (const it of oss) {
    assert.equal(estimateMonthly(it, { units: 500, facilities: 2, cycle: "monthly" }), 0);
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION" && !it.oss.archived);
  }
});
test("compare pairs, budget scenarios, and guides resolve cleanly", () => {
  assert.ok(COMPARE_PAIRS.length >= 24);
  for (const p of COMPARE_PAIRS) { assert.ok(bySlug.has(p.a), `Missing ${p.a}`); assert.ok(bySlug.has(p.b), `Missing ${p.b}`); }
  assert.ok(BUDGET_SCENARIOS.length >= 20); assert.equal(GUIDES.length, 4);
});
test("workbook generates valid xlsx zip with unit and facility formulas", () => {
  const bytes = buildStorageWorkbook({ mode: "pro", inputs: { units: 250, facilities: 2, cycle: "annual" } });
  const zip = unzipSync(bytes); assert.ok(zip["xl/workbook.xml"]);
  const xml = strFromU8(zip["xl/worksheets/sheet2.xml"]);
  assert.ok(xml.includes("Inputs!$B$3") && xml.includes("Inputs!$B$4") && xml.includes("Inputs!$B$5"));
});
test("sample workbook caps rows at 12", () => {
  const bytes = buildStorageWorkbook({ mode: "sample", inputs: { units: 250, facilities: 1, cycle: "annual" } });
  assert.ok(strFromU8(unzipSync(bytes)["xl/worksheets/sheet1.xml"]).includes("<v>12</v>"));
});
test("en and zh locale dictionaries have identical keys and placeholder parity", () => {
  const enKeys = Object.keys(en).sort(); assert.deepEqual(Object.keys(zh).sort(), enKeys);
  const ph = (s: string) => (s.match(/\{\w+\}/g) || []).sort();
  for (const k of enKeys) assert.deepEqual(ph((zh as Record<string, string>)[k]), ph((en as Record<string, string>)[k]), k);
});
