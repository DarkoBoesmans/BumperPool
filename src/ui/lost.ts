// The game can't start: the same poster as the 404 page, in your language, with a way to try again.
import { t } from "../i18n";
import { translateDom } from "../i18n/dom";
import { $, esc } from "./dom";

export function lost(why: "nogl" | "crash"): void {
  const gl = why === "nogl",
    title = gl ? t("No light over the table") : t("The lamp went out"),
    text = gl
      ? t("This device does not support WebGL, which the 3D café needs.")
      : t("Something went wrong while the café was opening. That is on us, not on you."),
    tip = gl
      ? t("Turn on hardware acceleration in your browser's settings, or try another browser.")
      : t("Try again. If it keeps happening, try another browser.");
  translateDom(); // the page's language, for a screen reader
  $("#title").hidden = $("#start").hidden = true;
  const el = document.createElement("section");
  el.className = "c-lost";
  el.setAttribute("role", "alert");
  el.innerHTML = `<div class="c-lost__card c-poster"><p class="c-lost__name" translate="no">Tjoepbiljart</p>
    <div class="c-lost__art" aria-hidden="true"></div><h1 class="c-lost__title">${esc(title)}</h1>
    <p class="c-lost__text">${esc(text)}</p><p class="c-lost__text">${esc(tip)}</p>
    <button class="c-btn c-btn--cta c-lost__go" type="button"><span class="c-btn__label">${esc(t("Open the door again"))}</span></button></div>`;
  $("main").append(el);
  const again = $("button", el);
  again.addEventListener("click", () => location.reload());
  again.focus();
}
