/**
 * Entry point. Looks up the page elements and wires the effect modules
 * together. Every effect is optional: if its element is missing, it is skipped,
 * and the page still works without any JavaScript.
 */
import { LOOP_SECONDS, prefersReducedMotion } from "./config.js";
import { formatClock } from "./utils.js";
import { createStarfield } from "./starfield.js";
import { createLoop } from "./loop.js";
import { flashNova } from "./nova.js";
import { initQuantumMoon } from "./quantum-moon.js";
import { initSolarSystem } from "./solar-system.js";

const byId = (id) => document.getElementById(id);

function init() {
  const canvas = byId("stars");
  const clock = byId("clock");
  const nova = byId("nova");
  const moon = byId("moon");

  initSolarSystem(byId("sys"), prefersReducedMotion);

  const starfield = canvas ? createStarfield(canvas) : null;
  if (moon) initQuantumMoon(moon);

  createLoop({
    seconds: LOOP_SECONDS,
    onTick(remaining) {
      if (clock) clock.textContent = formatClock(remaining);
      starfield?.draw(1 - remaining / LOOP_SECONDS);
    },
    onReset() {
      if (nova && !prefersReducedMotion) flashNova(nova);
    },
  });
}

init();
