import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

function computeSplit(bill, tipPct, people) {
  const cleanBill = Math.max(0, Number(bill) || 0);
  const cleanTip = Math.max(0, Number(tipPct) || 0);
  const cleanPeople = Math.max(1, parseInt(people, 10) || 1);
  const tipTotal = cleanBill * (cleanTip / 100);
  const grandTotal = cleanBill + tipTotal;
  const perPerson = grandTotal / cleanPeople;
  return {
    tipTotal: Number(tipTotal.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
    perPerson: Number(perPerson.toFixed(2))
  };
}

test("calculates 15% tip split across 4 teammates accurately", () => {
  const res = computeSplit(84.5, 15, 4);
  assert.equal(res.tipTotal, 12.67);
  assert.equal(res.grandTotal, 97.17);
  assert.equal(res.perPerson, 24.29);
});

test("handles zero tip and guards against zero teammates", () => {
  const res = computeSplit(50, 0, 0);
  assert.equal(res.tipTotal, 0);
  assert.equal(res.grandTotal, 50);
  assert.equal(res.perPerson, 50);
});

test("repository includes core web assets and OSS governance files", () => {
  for (const file of ["index.html", "styles.css", "app.js", "LICENSE", "CONTRIBUTING.md", "SECURITY.md"]) {
    assert.ok(fs.existsSync(file), `Expected ${file} to exist`);
  }
});

