// Lucky Draw package tests (packages/luckydraw, book: docs/LUCKYDRAW_RULES_BOOK.md). Added 23 Dec 2026 for AUD-GCR-04.
// SEED: the same entries and the same beacon always give the same winners. UNIQUE: nobody wins twice. REFUSE: bad input changes nothing or is refused.
import { test, expect } from "bun:test";
import { createHash } from "node:crypto";
import { luckyDrawRules, winnersFor, rankOf, registerWhy } from "../../packages/luckydraw/src";
import { newClock } from "../../packages/core/src";

const running = { ...newClock(), phase: "running" } as any;
const paused = { ...newClock(), phase: "paused", frozenAt: 0 } as any;
const ids = (n: number) => Array.from({ length: n }, (_, i) => "E" + (1000 + i));
const auto = (winners: number, extra: Record<string, unknown> = {}) => luckyDrawRules.init({ eid: "G1", ref: "7", draw: "auto", closeAt: 1000, winners, ...extra } as any, [], 0) as any;
const manual = (winners: number) => luckyDrawRules.init({ eid: "G1", ref: "7", draw: "manual", winners } as any, [], 0) as any;
const fill = (s: any, players: string[]) => luckyDrawRules.step(s, { type: "registerMany", players } as any, 0, running).state as any;
const drawAuto = (s: any, beacon: string) => luckyDrawRules.step(s, { type: "tick", beacon } as any, 1000, running);

test("SEED same entries and same beacon give the same winners, in the same order", () => {
  const a = drawAuto(fill(auto(5), ids(200)), "beacon-abc");
  const b = drawAuto(fill(auto(5), ids(200)), "beacon-abc");
  expect(a.state.over).toBe(true);
  expect(a.state.drawn).toHaveLength(5);
  expect(a.state.drawn).toEqual(b.state.drawn);
  expect(a.out).toEqual(b.out);
});
test("SEED the order people registered in does not change the winners", () => {
  const a = drawAuto(fill(auto(5), ids(200)), "beacon-abc");
  const b = drawAuto(fill(auto(5), ids(200).reverse()), "beacon-abc");
  expect(b.state.drawn).toEqual(a.state.drawn);
});
test("SEED another beacon gives another draw", () => {
  const a = winnersFor("G1", "7", "beacon-abc", ids(200), 5);
  const b = winnersFor("G1", "7", "beacon-xyz", ids(200), 5);
  expect(a).not.toEqual(b);
});
test("SEED anybody can check the draw: rank is SHA-256 of the public inputs, lowest ranks win", () => {
  const rank = (id: string) => createHash("sha256").update(`CB1-LUCKY|G1|7|beacon-abc|${id}`, "utf8").digest("hex");
  expect(rankOf("G1", "7", "beacon-abc", "E1000")).toBe(rank("E1000"));
  const expected = [...ids(200)].sort((x, y) => (rank(x) < rank(y) ? -1 : rank(x) > rank(y) ? 1 : 0)).slice(0, 5);
  expect(winnersFor("G1", "7", "beacon-abc", ids(200), 5)).toEqual(expected);
});
test("UNIQUE nobody wins twice, even with repeated entries", () => {
  const w = winnersFor("G1", "7", "b", ["A1", "A1", "B2", "B2", "C3"], 5);
  expect(w).toHaveLength(3);
  expect(new Set(w).size).toBe(w.length);
});
test("UNIQUE the same ID typed two ways is one entry (A-1101 = a 1101)", () => {
  const s = fill(auto(3), ["A-1101", "a 1101", "A/1101", "B-2"]);
  expect(s.entries).toEqual(["A1101", "B2"]);
  const one = luckyDrawRules.step(s, { type: "register", player: "a1101" } as any, 0, running).state as any;
  expect(one.entries).toEqual(["A1101", "B2"]);
  expect(registerWhy(s, "A 1101", 0, running)).toBe("You are already in the draw.");
});
test("UNIQUE more winners wanted than entries: every entry wins once, places in order", () => {
  const r = drawAuto(fill(auto(10), ids(4)), "beacon-abc");
  expect(r.state.drawn).toHaveLength(4);
  expect(new Set(r.state.drawn).size).toBe(4);
  expect(r.out.filter((o: any) => o.kind === "win").map((o: any) => o.position)).toEqual(["1st", "2nd", "3rd", "4th"]);
  expect(r.out[r.out.length - 1]).toEqual({ kind: "end" });
});
test("REFUSE a draw with no winner, or a non-number, cannot be set up", () => {
  expect(() => auto(0)).toThrow();
  expect(() => auto(-2)).toThrow();
  expect(() => auto(Number.NaN)).toThrow();
  expect(() => luckyDrawRules.init({ draw: "auto", closeAt: 1000, winners: "lots" } as any, [], 0)).toThrow();
});
test("REFUSE an automatic draw without a draw time cannot be set up", () => {
  expect(() => luckyDrawRules.init({ draw: "auto", winners: 1 } as any, [], 0)).toThrow();
});
test("REFUSE bad IDs are not entered and get the plain reason", () => {
  const s = auto(1);
  for (const bad of ["", "   ", "--", "A@1", "X".repeat(31)]) {
    expect(luckyDrawRules.step(s, { type: "register", player: bad } as any, 0, running).state.entries).toEqual([]);
    expect(registerWhy(s, bad, 0, running)).toBe("That Employee ID or Email ID is not valid.");
  }
  expect(fill(s, ["", "--", "A@1"]).entries).toEqual([]);
});
test("REFUSE no registration after the draw time, and none while paused", () => {
  const s = auto(1);
  expect(luckyDrawRules.step(s, { type: "register", player: "E1" } as any, 1000, running).state.entries).toEqual([]);
  expect(registerWhy(s, "E1", 1000, running)).toBe("Registration is closed.");
  expect(luckyDrawRules.step(s, { type: "register", player: "E1" } as any, 0, paused).state.entries).toEqual([]);
});
test("REFUSE an automatic draw waits for the draw time and the beacon", () => {
  const s = fill(auto(1), ids(10));
  expect(luckyDrawRules.step(s, { type: "tick", beacon: "b" } as any, 999, running).state.over).toBe(false);
  expect(luckyDrawRules.step(s, { type: "tick" } as any, 1000, running).state.over).toBe(false);
  expect(luckyDrawRules.step(s, { type: "draw", by: "organizer", beacon: "b" } as any, 1000, running).state.over).toBe(false);
});
test("REFUSE a manual draw only by the Organizer or Host, and only with a beacon", () => {
  const s = fill(manual(1), ids(10));
  expect(luckyDrawRules.step(s, { type: "draw", by: "player", beacon: "b" } as any, 0, running).state.over).toBe(false);
  expect(luckyDrawRules.step(s, { type: "draw", by: "organizer", beacon: "" } as any, 0, running).state.over).toBe(false);
  expect(luckyDrawRules.step(s, { type: "draw", by: "host", beacon: "b" } as any, 0, running).state.over).toBe(true);
});
test("REFUSE a finished draw never draws again", () => {
  const done = drawAuto(fill(auto(2), ids(10)), "beacon-abc").state;
  const again = luckyDrawRules.step(done, { type: "tick", beacon: "beacon-xyz" } as any, 2000, running);
  expect(again.state.drawn).toEqual(done.drawn);
  expect(again.out).toEqual([]);
  expect(registerWhy(done, "E9999", 0, running)).toBe("The draw is done.");
});
