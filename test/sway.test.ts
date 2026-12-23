// The start screen's camera: a full turn on a wide screen, a sway round the short end on an upright phone.
import { expect, test } from "bun:test";
import { introTurn, SWAY } from "../src/core/sway";

const run = (az: number, upright: boolean) => {
  let turn = 1;
  const seen: number[] = [];
  for (let i = 0; i < 6000; i++) seen.push((az += 0.016 * 0.08 * (turn = introTurn(az, turn, upright))));
  return seen;
};

test("an upright phone never swings out to the lamps along the long sides", () => {
  for (const start of [0.6, 0, Math.PI, -0.3]) {
    const end = Math.PI * Math.round(start / Math.PI);
    expect(Math.max(...run(start, true).map((a) => Math.abs(a - end)))).toBeLessThan(SWAY + 0.01);
  }
});

test("turned to a long side by hand, it swings back to the nearest end", () => {
  expect(Math.abs(run(1.4, true).at(-1)!)).toBeLessThan(SWAY + 0.01);
});

test("a wide screen keeps turning all the way round", () => {
  expect(run(0.6, false).at(-1)! - 0.6).toBeGreaterThan(Math.PI * 2);
});
