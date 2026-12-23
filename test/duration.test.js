import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDuration } from "../src/duration.js";

test("formats seconds only", () => {
  assert.equal(formatDuration(0), "0s");
  assert.equal(formatDuration(42), "42s");
});

test("formats minutes and seconds", () => {
  assert.equal(formatDuration(60), "1m 0s");
  assert.equal(formatDuration(125), "2m 5s");
});

test("rejects invalid input", () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(1.5), RangeError);
});
