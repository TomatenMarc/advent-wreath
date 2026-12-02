import { test } from "node:test";
import { strict as assert } from "node:assert";
import { adventCandleCount } from "./advent.js";

test("lights an additional candle on each Advent Sunday", () => {
  for (const [date, count] of [
    ["2026-11-28T22:59:59Z", 0],
    ["2026-11-28T23:00:00Z", 1],
    ["2026-12-05T23:00:00Z", 2],
    ["2026-12-12T23:00:00Z", 3],
    ["2026-12-19T23:00:00Z", 4],
    ["2026-12-24T23:00:00Z", 4],
    ["2026-12-25T23:00:00Z", 4],
    ["2026-12-26T22:59:59Z", 4],
    ["2026-12-26T23:00:00Z", 0],
  ]) {
    assert.equal(adventCandleCount(new Date(date)), count, date);
  }
});

test("handles Christmas on a Sunday", () => {
  assert.equal(adventCandleCount(new Date("2022-11-27T12:00:00Z")), 1);
  assert.equal(adventCandleCount(new Date("2022-12-18T12:00:00Z")), 4);
  assert.equal(adventCandleCount(new Date("2022-12-25T12:00:00Z")), 4);
  assert.equal(adventCandleCount(new Date("2022-12-26T12:00:00Z")), 4);
  assert.equal(adventCandleCount(new Date("2022-12-27T12:00:00Z")), 0);
});

test("handles fourth Advent on Christmas Eve", () => {
  assert.equal(adventCandleCount(new Date("2023-12-03T12:00:00Z")), 1);
  assert.equal(adventCandleCount(new Date("2023-12-24T12:00:00Z")), 4);
  assert.equal(adventCandleCount(new Date("2023-12-26T12:00:00Z")), 4);
});

test("leaves all candles unlit outside the season", () => {
  assert.equal(adventCandleCount(new Date("2026-01-01T12:00:00Z")), 0);
  assert.equal(adventCandleCount(new Date("2026-07-01T12:00:00Z")), 0);
  assert.equal(adventCandleCount(new Date("2026-12-31T12:00:00Z")), 0);
});