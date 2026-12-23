// The menus' pages: what goes on which page when a box is too small for all of it.
import { expect, test } from "bun:test";
import { pageStarts } from "../src/ui/pager";

const list = (n: number, h: number): [number, number][] => Array.from({ length: n }, (_, i) => [i * h, i * h + h]);

test("everything that fits stays on one page", () => {
  expect(pageStarts(list(4, 50), 200)).toEqual([0]);
  expect(pageStarts([], 200)).toEqual([0]);
});

test("a list is cut where the next item no longer fits", () => {
  expect(pageStarts(list(7, 50), 160)).toEqual([0, 3, 6]);
});

test("cards side by side turn the page together", () => {
  const cards = [0, 0, 100, 100, 200, 200].map((top, i): [number, number] => [top, top + (i % 2 ? 90 : 70)]);
  expect(pageStarts(cards, 195)).toEqual([0, 4]);
});

test("something taller than a page gets one of its own", () => {
  const items: [number, number][] = [
    [0, 40],
    [40, 400],
    [400, 440],
  ];
  expect(pageStarts(items, 100)).toEqual([0, 1, 2]);
});
