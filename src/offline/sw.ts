// The service worker behind "Play without internet" (ui/offline.ts turns it on and off). It keeps one copy of the game
// in the browser's cache. The network always comes first, so a new version shows at once and there are no version
// numbers to juggle; the copy steps in when the network is gone or takes too long. Records and café sounds never
// change, so those come from the copy first, and are kept once you have heard them.
import { byteRange } from "./range";

declare const FILES: string[]; // the game's own files, filled in by tools/build.ts
interface Extendable extends Event {
  waitUntil(p: Promise<unknown>): void;
}
interface Fetching extends Extendable {
  request: Request;
  respondWith(r: Promise<Response>): void;
}
interface Worker {
  addEventListener(type: "install" | "activate", f: (e: Extendable) => void): void;
  addEventListener(type: "fetch", f: (e: Fetching) => void): void;
  skipWaiting(): Promise<void>;
  clients: { claim(): Promise<void> };
}
const sw = self as unknown as Worker,
  CACHE = "tjoepbiljart",
  // ponytail: per file, so on a crawling line an old page can meet a new script once; the next load is right again
  PATIENCE = 4000; // ms

sw.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES))
      .then(() => sw.skipWaiting()),
  );
});
sw.addEventListener("activate", (e) => e.waitUntil(sw.clients.claim()));
sw.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(url.pathname.includes("/music/") ? sound(e) : page(e));
});

/** put a good answer in the copy; a full disk only means it isn't kept */
const keep = (e: Fetching, key: string, r: Response) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.put(key, r))
      .catch(() => {}),
  );

async function page(e: Fetching): Promise<Response> {
  const url = e.request.url.split(/[?#]/)[0],
    copy = caches.match(url),
    net = fetch(e.request).then((r) => {
      if (r.ok && r.status === 200) keep(e, url, r.clone());
      return r;
    });
  e.waitUntil(net.catch(() => {})); // a late answer still refreshes the copy
  const slow = new Promise<Response>((ok) => setTimeout(() => void copy.then((c) => c && ok(c)), PATIENCE));
  try {
    return await Promise.race([net, slow]);
  } catch (err) {
    const c = await copy;
    if (c) return c;
    throw err;
  }
}

async function sound(e: Fetching): Promise<Response> {
  const url = e.request.url,
    range = e.request.headers.get("range"),
    copy = await caches.match(url);
  if (copy) return range ? piece(copy, range) : copy;
  if (range && !/^bytes=0-(\d{4,})?$/.test(range)) return fetch(e.request); // a peek or a jump: not the whole record
  const r = await fetch(url),
    size = Number(r.headers.get("content-length"));
  if (r.status !== 200) return r;
  keep(e, url, r.clone());
  if (!range || !size || r.headers.get("content-encoding")) return r;
  const headers = new Headers(r.headers);
  headers.set("content-range", `bytes 0-${size - 1}/${size}`);
  return new Response(r.body, { status: 206, headers }); // plays while it comes in
}

async function piece(copy: Response, range: string): Promise<Response> {
  const blob = await copy.blob(),
    at = byteRange(range, blob.size);
  if (!at) return new Response(null, { status: 416, headers: { "content-range": `bytes */${blob.size}` } });
  return new Response(blob.slice(at[0], at[1] + 1), {
    status: 206,
    headers: {
      "content-type": copy.headers.get("content-type") || "audio/mpeg",
      "content-length": String(at[1] - at[0] + 1),
      "content-range": `bytes ${at[0]}-${at[1]}/${blob.size}`,
    },
  });
}
