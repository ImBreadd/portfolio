import { NOVA_FLASH_MS } from "./config.js";

/**
 * Flash a full-screen overlay white, then let it fade. The fade-in and
 * fade-out timing is defined in css/effects.css (#nova and #nova.on).
 *
 * @param {HTMLElement} overlay
 */
export function flashNova(overlay) {
  overlay.classList.add("on");
  setTimeout(() => overlay.classList.remove("on"), NOVA_FLASH_MS);
}
