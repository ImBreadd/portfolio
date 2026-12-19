import { clamp } from "./utils.js";

/** How many random positions to try before giving up on a teleport. */
const MAX_ATTEMPTS = 30;

/**
 * The quantum moon only exists where you can see it: the moment it scrolls
 * out of view it jumps somewhere else on the page.
 *
 * @param {HTMLElement} moon  Absolutely positioned element inside a relative body.
 */
export function initQuantumMoon(moon) {
  const pageWidth = () => document.documentElement.clientWidth;
  // The body's own height: scrollHeight would count the moon if it stuck out.
  const pageHeight = () => Math.max(document.body.offsetHeight, window.innerHeight);

  /** Move the moon to a given top offset and a random horizontal position. */
  function placeAt(top) {
    const size = moon.offsetWidth;
    moon.style.top = `${top}px`;
    moon.style.left = `${Math.random() * (pageWidth() - size)}px`;
  }

  /** Pick a spot just above or below the viewport that is currently off screen. */
  function teleport() {
    const size = moon.offsetWidth;
    const viewTop = window.scrollY;
    const viewHeight = window.innerHeight;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const below = Math.random() < 0.5;
      const jump = viewHeight * (Math.random() * 1.2);
      const candidate = below ? viewTop + viewHeight + jump : viewTop - size - jump;
      const top = clamp(candidate, 0, pageHeight() - size);

      const offScreen = top + size < viewTop || top > viewTop + viewHeight;
      if (offScreen) {
        placeAt(top);
        return;
      }
    }
  }

  // Start in view, near the right edge.
  moon.style.top = `${Math.round(window.innerHeight * 0.55)}px`;
  moon.style.left = `${pageWidth() - moon.offsetWidth - 24}px`;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) teleport();
    },
    { threshold: 0 }
  );
  observer.observe(moon);

  // If the page gets shorter, don't leave the moon hanging past the end of it.
  new ResizeObserver(() => {
    const bottom = moon.offsetTop + moon.offsetHeight;
    const offScreen = moon.offsetTop > window.scrollY + window.innerHeight;
    if (bottom > pageHeight() && offScreen) teleport();
  }).observe(document.body);
}
