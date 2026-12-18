import { SUN_BURST_SCALE, SUN_GROWTH, SUN_GROWTH_CURVE } from "./config.js";

/**
 * @typedef {Object} SolarSystem
 * @property {(progress: number) => void} setProgress  Size the sun for a point in the loop (0 to 1).
 * @property {() => void} burst      Swell the sun rapidly, just before the supernova.
 * @property {(progress?: number) => void} reset   Snap the sun back with no transition.
 * @property {() => {x: number, y: number}} center  Viewport position of the sun's centre.
 */

/**
 * Controls the hero's solar system. The orbits are SMIL animations in the
 * markup; this module pauses them for reduced-motion visitors and drives the
 * sun, which slowly expands as the loop runs. The size is a CSS custom
 * property (--sun-scale), and css/solar-system.css does the actual scaling.
 *
 * @param {SVGSVGElement | null} svg
 * @param {boolean} reduceMotion
 * @returns {SolarSystem}
 */
export function initSolarSystem(svg, reduceMotion) {
  if (svg && reduceMotion) svg.pauseAnimations?.();

  const setScale = (value) => svg?.style.setProperty("--sun-scale", value.toFixed(3));
  const scaleFor = (progress) => 1 + SUN_GROWTH * Math.pow(progress, SUN_GROWTH_CURVE);

  return {
    setProgress(progress) {
      setScale(scaleFor(progress));
    },

    burst() {
      svg?.classList.add("is-bursting");
      setScale(SUN_BURST_SCALE);
    },

    reset(progress = 0) {
      if (!svg) return;
      svg.classList.add("is-resetting");
      svg.classList.remove("is-bursting");
      setScale(scaleFor(progress));
      svg.getBoundingClientRect(); // flush styles so the jump is not animated
      svg.classList.remove("is-resetting");
    },

    center() {
      if (!svg) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      // The sun sits at the centre of the SVG's viewBox.
      const box = svg.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    },
  };
}
