/**
 * Entry point. Looks up the page elements and wires the effect modules
 * together. Every effect is optional: if its element is missing, it is skipped,
 * and the page still works without any JavaScript.
 *
 * The life of a loop:
 *   1. The clock counts down; stars burn out and the sun slowly expands.
 *   2. Visitors can meditate, which fast-forwards to the end of the loop.
 *   3. At zero the sun swells and a supernova washes over the page.
 *   4. While the screen is covered everything resets and a new loop begins.
 */
import { LOOP_SECONDS, prefersReducedMotion } from "./config.js";
import { formatClock } from "./utils.js";
import { createStarfield } from "./starfield.js";
import { createLoop } from "./loop.js";
import { createMeditation } from "./meditation.js";
import { supernova } from "./nova.js";
import { initQuantumMoon } from "./quantum-moon.js";
import { initSolarSystem } from "./solar-system.js";
import { initMenu } from "./menu.js";
import { initDisclosure } from "./disclosure.js";
import { initReveal } from "./reveal.js";

/** Elements that fade up into place as they are scrolled into view. */
const REVEAL_SELECTOR =
  "section > h2, .section__intro, .timeline > li, .card, .skill-grid > div, .footer__text > *";

const byId = (id) => document.getElementById(id);

function init() {
  document.querySelectorAll(".menu").forEach(initMenu);
  if (!prefersReducedMotion) {
    initReveal(document.querySelectorAll(REVEAL_SELECTOR));
    document.querySelectorAll(".card__more").forEach(initDisclosure);
  }

  const canvas = byId("stars");
  const clock = byId("clock");
  const nova = byId("nova");
  const novaCore = byId("nova-core");
  const moon = byId("moon");

  const sun = initSolarSystem(byId("sys"), prefersReducedMotion);
  const starfield = canvas ? createStarfield(canvas) : null;
  if (moon) initQuantumMoon(moon);

  /** True from the moment the loop ends until the screen is fully white. */
  let ending = false;

  const progressOf = (remaining) => 1 - remaining / LOOP_SECONDS;

  function render(remaining) {
    if (clock) clock.textContent = formatClock(remaining);
    starfield?.draw(progressOf(remaining));
    sun.setProgress(progressOf(remaining));
  }

  async function endLoop() {
    if (ending) return;
    ending = true;

    if (clock) clock.textContent = formatClock(0);
    starfield?.draw(1);
    sun.burst();

    const finish = () => {
      ending = false;
      sun.reset(progressOf(loop.remaining()));
      render(loop.remaining());
    };

    if (nova && novaCore) {
      await supernova({
        overlay: nova,
        core: novaCore,
        origin: sun.center(),
        onPeak: finish,
        reduceMotion: prefersReducedMotion,
      });
    } else {
      finish();
    }
  }

  const loop = createLoop({
    seconds: LOOP_SECONDS,
    onTick(remaining) {
      if (!ending) render(remaining);
    },
    onReset: endLoop,
  });

  const trigger = byId("meditate");
  if (trigger) {
    createMeditation({
      loop,
      trigger,
      stopButton: byId("meditate-stop"),
      isBusy: () => ending,
      reduceMotion: prefersReducedMotion,
    });
  }
}

init();
