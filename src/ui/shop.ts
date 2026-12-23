// The shop: buy with tokens, equip what you own. Rewards (freeplay goals and the trophies of regulars you beat)
// have a gold edge and say what earns them. Items of the hidden legends show up after the old arcade code.
import { SLOTS, ITEMS, type Item, type Slot } from "../data/shop";
import { findOpponent } from "../data/regulars";
import { t } from "../i18n";
import { me, buy, canBuy, equip, equipped } from "../profile/profile";
import { sfx } from "../audio/sfx";
import { $, $$, esc } from "./dom";
import { initTabs } from "./tabs";
import { views } from "./menu";
import { firstPage } from "./pager";
import { paintWare } from "./wares";

let slot: Slot = "cue";
let ready = false;
/** called after a purchase or a change of look, so the table and figures follow */
export const shop = { changed: (): void => {} };

/** what earns a reward: a freeplay goal, or beating the regular it belongs to */
const goal = (i: Item): string =>
  i.from ? t("Beat {name}", { name: findOpponent(i.from).name }) : t(i.free?.goal || "");

/** the price, or how far you are from it */
const price = (i: Item): string =>
  !i.price
    ? t("Free")
    : canBuy(i)
      ? t("Buy · {price}", { price: i.price })
      : t("{price} · {n} short", { price: i.price, n: i.price - me.tokens });

function card(i: Item): string {
  const own = !!me.owned[i.id],
    on = own && equipped(i.id),
    reward = !!(i.free || i.from),
    locked = !!i.venue && !me.seen[i.venue] && !reward;
  const act = on
    ? `<button class="c-btn c-btn--small" type="button" disabled>${esc(t("Equipped"))}</button>`
    : own
      ? `<button class="c-btn c-btn--small" type="button" data-equip="${i.id}">${esc(t("Equip"))}</button>`
      : reward
        ? `<button class="c-btn c-btn--small" type="button" data-buy="${i.id}" ${canBuy(i) ? "" : "disabled"}>${esc(t(canBuy(i) ? "Collect" : i.from ? "Trophy" : "Freeplay reward"))}</button>`
        : locked
          ? `<button class="c-btn c-btn--small" type="button" disabled>${esc(t("Play there first"))}</button>`
          : `<button class="c-btn c-btn--small" type="button" data-buy="${i.id}" ${canBuy(i) ? "" : "disabled"}>${esc(price(i))}</button>`;
  return `<div class="c-item${reward ? " c-item--free" : ""}${on ? " is-equipped" : ""}" role="listitem">
    <canvas class="c-item__art" width="64" height="64" data-ware="${i.id}" aria-hidden="true"></canvas>
    <b class="c-item__name">${esc(t(i.name))}</b>
    <span class="c-item__desc">${esc(t(i.desc))}</span>
    ${reward && !own ? `<span class="c-item__goal">${esc(goal(i))}</span>` : ""}
    <span class="c-item__act">${act}</span></div>`;
}

function renderShop(): void {
  if (!ready) {
    ready = true;
    const tabs = $("#shopTabs");
    tabs.innerHTML = SLOTS.map(
      (s) =>
        `<button class="c-tabs__tab" type="button" role="tab" data-slot="${s.id}" aria-selected="${s.id === slot}">${esc(t(s.label))}</button>`,
    ).join("");
    initTabs(tabs, (t) => {
      slot = t.dataset.slot as Slot;
      grid();
      firstPage($("#shopGrid"));
    });
    $("#shopGrid").addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-buy],[data-equip]");
      if (!b) return;
      if (b.dataset.buy && buy(b.dataset.buy)) sfx("coin");
      if (b.dataset.equip) equip(b.dataset.equip);
      shop.changed();
      renderShop();
    });
  }
  for (const b of $$("#shopTabs [data-slot]")) b.textContent = t(SLOTS.find((s) => s.id === b.dataset.slot)!.label);
  $("#walletNum").textContent = String(me.tokens);
  grid();
}
function grid(): void {
  const shelf = ITEMS.filter((i) => i.slot === slot),
    hidden = me.pearl ? 0 : shelf.filter((i) => i.secret).length;
  const box = $("#shopGrid"),
    items = shelf.filter((i) => !i.secret || me.pearl),
    note = (cls: string, text: string) => `<p class="${cls}" role="listitem">${esc(text)}</p>`;
  // the small print closes the last page, so it never takes room from the shelf
  box.innerHTML =
    items.map(card).join("") +
    (hidden
      ? note(
          "c-shop__secret",
          t("{n} more on this shelf, after the old arcade code: up, up, down, down, left, right, left, right, B, A.", {
            n: hidden,
          }),
        )
      : "") +
    note(
      "c-shop__note",
      t(
        "Looks only: nothing here changes how the balls roll. Win matches for tokens. Gold-edged items can't be bought: beat a regular for their trophy, or earn them in freeplay. Your table and bar are your home: the start screen and two-player games. Regulars play in their own bar, on their own table.",
      ),
    );
  for (const cv of $$<HTMLCanvasElement>("[data-ware]", box))
    paintWare(
      cv,
      items.find((i) => i.id === cv.dataset.ware)!,
      me.look,
    );
}
views.shop = renderShop;
