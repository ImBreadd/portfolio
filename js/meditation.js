import { MEDITATION_SECONDS } from "./config.js";
import { easeInOutCubic } from "./utils.js";

/** Stop this many seconds short of the end so the loop is not ended by accident. */
const END_MARGIN = 0.05;

/**
 * Meditation: sit by the fire and let time pass until the loop ends.
 *
 * It fast-forwards the loop clock along an ease-in-out curve over a few real
 * seconds, so the stars burn out and the sun swells in a time-lapse. When the
 * loop reaches its end, the loop's own onReset fires and plays the supernova.
 * The visitor can stop early with the Stop button or the Escape key, and time
 * stays where it got to.
 *
 * @param {Object} options
 * @param {import("./loop.js").Loop} options.loop
 * @param {HTMLElement} options.trigger     Button that starts meditating.
 * @param {HTMLElement} [options.stopButton]  Button that stops it early.
 * @param {() => boolean} [options.isBusy]    Return true to block starting (e.g. during the supernova).
 * @param {boolean} [options.reduceMotion]    Jump straight to the end with no time-lapse.
 */
export function createMeditation({ loop, trigger, stopButton, isBusy, reduceMotion }) {
  const root = document.body;
  let active = false;
  let frameId = 0;
  let startedAt = 0;
  let startRemaining = 0;
  let advanced = 0;

  function end() {
    active = false;
    cancelAnimationFrame(frameId);
    root.classList.remove("is-meditating");
  }

  /** Run the loop to its end, which triggers the supernova. */
  function finish() {
    end();
    loop.advance(loop.remaining() + END_MARGIN);
    loop.tick();
  }

  function frame(now) {
    const fraction = Math.min((now - startedAt) / (MEDITATION_SECONDS * 1000), 1);
    const target = startRemaining * easeInOutCubic(fraction);

    // Never skip past the end here: the last step is taken by finish().
    const room = Math.max(loop.remaining() - END_MARGIN, 0);
    const step = Math.min(target - advanced, room);
    advanced += step;
    loop.advance(step);
    loop.tick();

    if (fraction >= 1) finish();
    else frameId = requestAnimationFrame(frame);
  }

  function start() {
    if (active || isBusy?.()) return;
    active = true;
    startRemaining = loop.remaining();
    advanced = 0;
    root.classList.add("is-meditating");

    if (reduceMotion) {
      finish();
      return;
    }
    startedAt = performance.now();
    frameId = requestAnimationFrame(frame);
  }

  trigger.addEventListener("click", start);
  stopButton?.addEventListener("click", () => active && end());
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && active) end();
  });
}
