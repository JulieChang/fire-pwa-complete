import test from "node:test";
import assert from "node:assert/strict";
import { DRAFT_KEY, CALCULATED_KEY, readDiagnosticInputs } from "../src/diagnosis-storage.js";

const mockStorage = (data) => ({ getItem: (key) => data[key] ?? null });
const cash = (currentCash) => JSON.stringify({ currentCash });

test("an unsubmitted draft cannot become the report on load", () => {
  const inputs = readDiagnosticInputs(mockStorage({
    [DRAFT_KEY]: cash(320000),
    [CALCULATED_KEY]: cash(300000),
  }));
  assert.equal(inputs.draft.currentCash, 320000);
  assert.equal(inputs.confirmed.currentCash, 300000);
  assert.equal(inputs.hasCalculated, true);
});

test("a first-time draft stays a draft; a damaged draft does not erase confirmed data", () => {
  const newVisit = readDiagnosticInputs(mockStorage({ [DRAFT_KEY]: cash(320000) }));
  assert.equal(newVisit.draft.currentCash, 320000);
  assert.equal(newVisit.confirmed.currentCash, 180000);
  assert.equal(newVisit.hasCalculated, false);
  const existing = readDiagnosticInputs(mockStorage({
    [DRAFT_KEY]: "invalid",
    [CALCULATED_KEY]: cash(300000),
  }));
  assert.equal(existing.draft.currentCash, 300000);
  assert.equal(existing.confirmed.currentCash, 300000);
});
