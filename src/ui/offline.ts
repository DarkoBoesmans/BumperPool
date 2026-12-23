// Settings, Game: "Play without internet". Off until you ask for it, by the switch or by putting the game on your home
// screen; off again, or Delete my data, removes the copy. The work itself is in offline/sw.ts.
import { onLang, t } from "../i18n";
import { app, saveSettings } from "./app";
import { $ } from "./dom";

const SW = "sw.js";
const installed = (): boolean => matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
/** what the switch stands on: your choice, or without one, whether the game sits on your home screen */
const wanted = (): boolean => app.set.offline ?? installed();

/** take the copy of the game out of the browser */
export async function dropCopy(): Promise<void> {
  const reg = await navigator.serviceWorker?.getRegistration();
  await reg?.unregister();
  if ("caches" in globalThis) await caches.delete("tjoepbiljart");
}

export function initOffline(): void {
  const btn = $("#optOffline"),
    desc = $("#offlineDesc");
  if (!("serviceWorker" in navigator)) return; // the switch stays hidden: this browser can't
  btn.hidden = false;
  let state: "off" | "busy" | "on" | "failed" = "off";
  const draw = () => {
    btn.setAttribute("aria-checked", String(state === "busy" || state === "on"));
    desc.textContent =
      state === "busy"
        ? t("Keeping a copy of the game…")
        : state === "on"
          ? t("On: the game also starts without internet. Records join once you have heard them.")
          : state === "failed"
            ? t("That didn't work here. Check your connection, or the free space on your device.")
            : t("Off: the game needs internet to start. On keeps a copy in this browser, about 2 MB.");
  };
  const start = async () => {
    state = "busy";
    draw();
    try {
      const reg = await navigator.serviceWorker.register(SW),
        w = reg.installing ?? reg.waiting ?? reg.active!;
      await new Promise<void>((ok, no) => {
        const look = () =>
          w.state === "activated" ? ok() : w.state === "redundant" ? no(new Error("not kept")) : undefined;
        w.addEventListener("statechange", look);
        look();
      });
      state = "on";
    } catch {
      state = "failed";
    }
    draw();
  };
  btn.addEventListener("click", async () => {
    const on = state === "off" || state === "failed";
    app.set.offline = on;
    saveSettings();
    if (on) return start();
    state = "off";
    draw();
    await dropCopy();
  });
  onLang(draw);
  draw();
  if (wanted()) void start();
}
