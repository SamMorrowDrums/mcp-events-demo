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
  assert.equal(formatDuration(3599), "59m 59s");
});

test("formats hours, minutes, and seconds", () => {
  assert.equal(formatDuration(3600), "1h 0m 0s");
  assert.equal(formatDuration(3725), "1h 2m 5s");
  assert.equal(formatDuration(90061), "25h 1m 1s");
});

test("rejects invalid input", () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(1.5), RangeError);
});
