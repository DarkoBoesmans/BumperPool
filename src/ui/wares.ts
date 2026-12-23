// What the shop sells, drawn in the same chunky pixels as the portraits: the cue itself, you wearing the thing, the
// table from above, a corner of the bar. The canvas is always square.
import type { Item } from "../data/shop";
import type { Look } from "../types";
import { venueById } from "../data/venues";
import { paintPortrait } from "../people/portrait";

type Rect = (x: number, y: number, w: number, h: number, col: string) => void;

export function paintWare(cv: HTMLCanvasElement, i: Item, look: Look): void {
  if (i.look) return paintPortrait(cv, { look: { ...look, ...i.look }, grade: "common" });
  const c = cv.getContext("2d")!,
    s = cv.width / 32,
    r: Rect = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(x * s, y * s, w * s, h * s);
    };
  if (i.cue) cue(r, i.cue);
  else if (i.table) table(r, i.table);
  else if (i.venue) bar(r, i.venue);
}

/** butt bottom left, tip top right, on dark green cloth */
function cue(r: Rect, q: NonNullable<Item["cue"]>): void {
  r(0, 0, 32, 32, "#16423a");
  for (let y = 0; y < 32; y += 2) r(0, y, 32, 1, "rgba(0,0,0,.12)");
  for (let k = 0; k < 26; k++) {
    const x = 3 + k,
      y = 27 - k,
      w = k < 12 ? 3 : 2,
      ring = k === 1 || k === 10 || k === 11;
    r(x + 1, y + 2, w, 2, "rgba(0,0,0,.35)"); // its shadow
    if (q.glow) r(x - 1, y - 1, w + 2, w + 2, q.glow + "55");
    r(x, y, w, w, ring ? q.ring : k < 10 ? q.butt : k > 24 ? "#4f97ff" : q.shaft);
    if (!ring && k < 25) r(x, y, 1, 1, "rgba(255,255,255,.28)");
  }
}

function table(r: Rect, q: NonNullable<Item["table"]>): void {
  r(0, 0, 32, 32, "#2a1610");
  r(2, 7, 29, 19, "rgba(0,0,0,.4)");
  r(1, 6, 29, 18, q.rail);
  r(1, 6, 29, 1, "rgba(255,255,255,.25)");
  r(3, 8, 25, 14, q.cloth);
  r(3, 8, 25, 1, "rgba(0,0,0,.3)");
  for (const x of [4, 26]) r(x, 14, 1, 2, "#0a0605"); // the goals
  for (const [x, y] of [
    [15, 11],
    [15, 18],
    [11, 14],
    [19, 14],
  ])
    r(x, y, 1, 1, "#f4ead2"); // four of the posts
  for (const y of [10, 12, 17, 19]) {
    r(6, y, 1, 1, "#ffffff");
    r(24, y, 1, 1, "#e0392c");
  }
}

/** wallpaper, floor, and a table under its lamp */
function bar(r: Rect, id: string): void {
  const v = venueById(id);
  r(0, 0, 32, 21, v.wall.paper);
  r(0, 13, 32, 1, v.wall.rail);
  r(0, 14, 32, 7, "rgba(0,0,0,.28)");
  for (let y = 0; y < 3; y++)
    for (let x = 0; x < 8; x++) r(x * 4, 21 + y * 4, 4, 4, (x + y) % 2 ? v.floor.a : v.floor.b);
  r(15, 0, 2, 4, "#1a0f0a");
  r(12, 4, 8, 3, "#1f7a4a");
  r(13, 7, 6, 1, "#ffe9a8");
  r(9, 8, 14, 10, "rgba(255,225,150,.13)");
  r(8, 18, 16, 2, "#17705c");
  r(7, 20, 18, 3, "#4a1f14");
  r(8, 23, 2, 6, "#3a160e");
  r(22, 23, 2, 6, "#3a160e");
}
