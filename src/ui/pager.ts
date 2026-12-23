// Menus don't scroll, like on a console: a box ([data-paged]) with more in it than fits is cut into pages, with a
// small "1 / 3" and two arrows under it, and a finger swipes through them. What fits, and so how many pages there
// are, is measured again whenever the box, its contents or the language changes.
import { onLang, t } from "../i18n";
import { $, $$ } from "./dom";

/** the first item of every page: items as [top, bottom], a page `room` high. Items side by side stay together, and an
 * item taller than a page gets one to itself. */
export function pageStarts(items: [number, number][], room: number): number[] {
  const starts = [0];
  for (let i = 1; i < items.length; i++) {
    const from = starts.at(-1)!;
    if (items[i][1] - items[from][0] <= room) continue;
    let row = i;
    while (row > from && items[row - 1][0] === items[i][0]) row--;
    if (row > from) starts.push(row);
  }
  return starts;
}

const first = new WeakMap<Element, () => void>();
/** back to the first page: another tab, another shelf */
export const firstPage = (box: Element): void => first.get(box)?.();

function paged(box: HTMLElement): void {
  const chev = `<svg class="o-icon" aria-hidden="true"><use href="#i-chev"/></svg>`,
    nav = document.createElement("div");
  nav.className = "c-pager";
  nav.hidden = true;
  nav.setAttribute("role", "group");
  nav.innerHTML = `<button class="c-pager__btn c-pager__btn--prev" type="button" data-page="prev">${chev}</button><span class="c-pager__at" role="status"></span><button class="c-pager__btn" type="button" data-page="next">${chev}</button>`;
  box.after(nav);
  let page = 0,
    pages = 1;
  const layout = () => {
    if (!box.clientHeight) return; // not on screen
    const kids = ([...box.children] as HTMLElement[]).filter((k) => !k.hidden);
    for (const k of kids) k.classList.remove("is-away");
    nav.hidden = true;
    let starts = [0];
    if (box.scrollHeight > box.clientHeight + 1) {
      nav.hidden = false; // it takes its own room from the box, so measure with it there
      starts = pageStarts(
        kids.map((k) => [k.offsetTop, k.offsetTop + k.offsetHeight]),
        box.clientHeight - parseFloat(getComputedStyle(box).paddingBottom),
      );
      nav.hidden = starts.length < 2;
    }
    pages = starts.length;
    page = Math.min(page, pages - 1);
    kids.forEach((k, i) => k.classList.toggle("is-away", i < starts[page] || i >= (starts[page + 1] ?? Infinity)));
    $(".c-pager__at", nav).textContent = `${page + 1} / ${pages}`;
    box.scrollTop = 0;
  };
  const turn = (d: number) => {
    page = (page + d + pages) % pages; // round and round, so neither arrow ever goes dead under your finger
    layout();
  };
  const label = () => {
    nav.setAttribute("aria-label", t("Pages"));
    $("[data-page=prev]", nav).setAttribute("aria-label", t("Previous page"));
    $("[data-page=next]", nav).setAttribute("aria-label", t("Next page"));
    layout();
  };
  $("[data-page=prev]", nav).addEventListener("click", () => turn(-1));
  $("[data-page=next]", nav).addEventListener("click", () => turn(1));
  let x = 0,
    y = 0,
    swipe = false;
  box.addEventListener(
    "touchstart",
    (e) => {
      swipe = e.touches.length === 1 && !(e.target as HTMLElement).closest("input");
      ({ clientX: x, clientY: y } = e.touches[0]);
    },
    { passive: true },
  );
  box.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x,
      dy = e.changedTouches[0].clientY - y;
    if (!swipe || pages < 2 || Math.abs(dx) < 40 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    e.preventDefault(); // a swipe is not a tap on what it ends on
    turn(dx < 0 ? 1 : -1);
  });
  first.set(box, () => {
    page = 0;
    layout();
  });
  new ResizeObserver(layout).observe(box);
  new MutationObserver(layout).observe(box, { childList: true });
  void document.fonts.ready.then(layout);
  onLang(label);
  label();
}

export const initPagers = (): void => $$("[data-paged]").forEach(paged);
