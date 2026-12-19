import assert from "node:assert/strict";
import test from "node:test";
import { requestSummary } from "./request_summary";

test("a capped response describes the latest requests, not all traffic", () => {
  const recent = Array.from({ length: 200 }, (_, i) => ({
    statusCode: i < 20 ? 500 : 200,
    latencyMs: i < 20 ? 110 : 10,
  }));

  assert.deepEqual(requestSummary(recent), [
    { label: "Recent Requests", value: 200 },
    { label: "Success Rate", value: "90%" },
    { label: "Avg Latency", value: "20 ms" },
  ]);
});

test("small samples use their actual size and include redirects as successes", () => {
  const cards = requestSummary([
    { statusCode: 302, latencyMs: 1 },
    { statusCode: 400, latencyMs: 4 },
  ]);
  assert.deepEqual(
    cards.map((card) => card.value),
    [2, "50%", "3 ms"],
  );
});

test("an empty response has no rate or latency", () => {
  assert.deepEqual(
    requestSummary([]).map((card) => card.value),
    [0, "--", "--"],
  );
});
