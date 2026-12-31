// Project CORP_TAMBOLA (game core). Date 2026-12-31. Audit points GCR-05 and P2-GCR-02.
// This file sits in tests/core-owner because CI runs that folder (.github/workflows/test.yml).
import { expect, test } from "bun:test";
import * as core from "../../packages/core/src";
import { luckRules, ranking, NO_FATE } from "../../packages/luck/src";

test("GCR-05: the second draw is not exported with the shared core", () => {
  for (const name of ["draw", "drawInit", "drawReady", "register"]) expect(name in core).toBe(false);
});

const start = (fate: Record<string, unknown>, players = ["a", "b", "c"]) => luckRules.init({ fate } as never, players, 0);

test("P2-GCR-02: a player with no fate number does not win the tie", () => {
  const s = start({ b: 900, c: 5 });
  expect(s.scores.a!.fate).toBe(NO_FATE);
  expect(ranking(s.scores)).toEqual(["c", "b", "a"]);
  expect(ranking(start({ a: NaN, b: 0 }, ["a", "b"]).scores)).toEqual(["b", "a"]);
});

test("P2-GCR-02: with no fate numbers at all the given order is kept", () => {
  expect(ranking(start({}).scores)).toEqual(["a", "b", "c"]);
});
