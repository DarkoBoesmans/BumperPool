// Offline play: the pieces of a record an audio player asks for.
import { expect, test } from "bun:test";
import { byteRange } from "../src/offline/range";

test("whole files, pieces and tails", () => {
  expect(byteRange("bytes=0-", 1000)).toEqual([0, 999]);
  expect(byteRange("bytes=0-1", 1000)).toEqual([0, 1]);
  expect(byteRange("bytes=200-5000", 1000)).toEqual([200, 999]);
  expect(byteRange("bytes=-100", 1000)).toEqual([900, 999]);
});

test("nonsense gives nothing", () => {
  for (const h of ["", "bytes=-", "bytes=1000-", "bytes=9-3", "bytes=0-1,5-9", "items=0-1"])
    expect(byteRange(h, 1000)).toBeNull();
  expect(byteRange("bytes=0-", 0)).toBeNull();
});
