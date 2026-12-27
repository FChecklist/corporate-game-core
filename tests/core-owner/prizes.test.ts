// Project: corporate-game-core. 28 Dec 2026. Purpose: a tie split never produces Infinity, NaN or a negative share.
import { describe, expect, test } from "bun:test";
import { splitTie } from "../../packages/core/src/prizes";

describe("splitTie", () => {
  test("equal floored shares; the leftover stays", () => expect(splitTie(100, 3)).toEqual({ each: 33, left: 1 }));
  test("no winners or a bad number: nothing is paid", () => {
    for (const n of [0, -2, 1.5, NaN]) expect(splitTie(100, n)).toEqual({ each: 0, left: 100 });
  });
  test("no amount: nothing", () => { for (const a of [0, -5, NaN]) expect(splitTie(a, 2)).toEqual({ each: 0, left: 0 }); });
});
