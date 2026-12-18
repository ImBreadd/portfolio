import { NOVA_BLAST_MS, NOVA_FADE_MS, NOVA_HOLD_MS } from "./config.js";
import { sleep } from "./utils.js";

/** Radius of the blast element in CSS pixels (see #nova-core in effects.css). */
const CORE_RADIUS = 50;

/** Fraction of that radius that is solid (white fading to light blue); the rest fades out. */
const SOLID_FRACTION = 0.3;

let running = false;

/**
 * Play the supernova: a blast grows from the sun until the whole screen is
 * light blue, the page state is reset while nothing is visible, then the light blue
 * fades away.
 *
 * @param {Object} options
 * @param {HTMLElement} options.overlay   Fixed full-screen container (#nova).
 * @param {HTMLElement} options.core      The blast element inside it (#nova-core).
 * @param {{x: number, y: number}} options.origin   Viewport position of the sun.
 * @param {() => void} options.onPeak     Called while the screen is fully covered.
 * @param {boolean} [options.reduceMotion]  Skip the animation and just call onPeak.
 * @returns {Promise<void>} Resolves when the overlay has gone.
 */
export async function supernova({ overlay, core, origin, onPeak, reduceMotion }) {
  if (running) return;
  running = true;

  try {
    if (reduceMotion) {
      onPeak();
      return;
    }

    const { innerWidth: w, innerHeight: h } = window;
    const inView = origin.x >= 0 && origin.x <= w && origin.y >= 0 && origin.y <= h;
    // If the sun has been scrolled off screen, blast outwards from the middle.
    const x = inView ? origin.x : w / 2;
    const y = inView ? origin.y : h / 2;

    // Scale needed for the solid part to reach the farthest corner.
    const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const scale = reach / (CORE_RADIUS * SOLID_FRACTION);

    core.style.left = `${x}px`;
    core.style.top = `${y}px`;
    overlay.classList.add("active");

    await core.animate(
      [{ transform: "scale(0.05)" }, { transform: `scale(${scale})` }],
      { duration: NOVA_BLAST_MS, easing: "cubic-bezier(0.55, 0, 0.85, 0.35)", fill: "forwards" }
    ).finished;

    onPeak();
    await sleep(NOVA_HOLD_MS);

    await overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: NOVA_FADE_MS,
      easing: "ease-out",
      fill: "forwards",
    }).finished;
  } finally {
    overlay.getAnimations().forEach((a) => a.cancel());
    core.getAnimations().forEach((a) => a.cancel());
    overlay.classList.remove("active");
    running = false;
  }
}
