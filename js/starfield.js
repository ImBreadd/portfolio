import { STAR_AREA_PER_STAR, STAR_FADE_WINDOW } from "./config.js";
import { clamp, debounce, randomBetween } from "./utils.js";

const TAU = Math.PI * 2;

/**
 * @typedef {Object} Star
 * @property {number} x
 * @property {number} y
 * @property {number} radius
 * @property {number} alpha     Base brightness, 0 to 1.
 * @property {boolean} warm     Warm (orange) star instead of a cool white one.
 * @property {number} dieAt     Loop progress, 0 to 1, at which the star is gone.
 */

/**
 * Create a full-screen starfield on a canvas. Each star is given a random
 * moment in the loop at which it fades out, so the sky thins as the loop runs.
 *
 * @param {HTMLCanvasElement} canvas
 * @returns {{ draw(progress: number): void }}
 */
export function createStarfield(canvas) {
  const ctx = canvas.getContext("2d");
  /** @type {Star[]} */
  let stars = [];
  let progress = 0;

  /** @returns {Star} */
  const makeStar = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: randomBetween(0.2, 1.5),
    alpha: randomBetween(0.2, 0.9),
    warm: Math.random() < 0.12,
    dieAt: randomBetween(0.03, 1),
  });

  /** Resize the canvas to the viewport and generate a fresh set of stars. */
  function seed() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.round((canvas.width * canvas.height) / STAR_AREA_PER_STAR);
    stars = Array.from({ length: count }, makeStar);
    render();
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const star of stars) {
      // 1 while the star is alive, easing to 0 as progress reaches dieAt.
      const fade = clamp((star.dieAt - progress) / STAR_FADE_WINDOW, 0, 1);
      if (fade === 0) continue;

      const rgb = star.warm ? "255, 200, 150" : "220, 230, 255";
      ctx.fillStyle = `rgba(${rgb}, ${star.alpha * fade})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, TAU);
      ctx.fill();
    }
  }

  /**
   * Re-seed when the width changes. A height-only change (mobile address
   * bar showing or hiding) just resizes the canvas so the stars don't jump.
   */
  const onResize = debounce(() => {
    if (window.innerWidth !== canvas.width) {
      seed();
    } else {
      canvas.height = window.innerHeight;
      render();
    }
  }, 200);

  window.addEventListener("resize", onResize);
  seed();

  return {
    /** @param {number} p Loop progress from 0 (start) to 1 (end). */
    draw(p) {
      progress = p;
      render();
    },
  };
}
