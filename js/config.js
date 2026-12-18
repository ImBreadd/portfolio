/**
 * Shared constants. Tweak the behaviour of the effects from one place.
 */

/** Length of one "loop" in seconds. The stars burn out over this period. */
export const LOOP_SECONDS = 22 * 60;

/** Real time, in seconds, that "meditating until the end of the loop" takes. */
export const MEDITATION_SECONDS = 9;

/** One star is drawn per this many square pixels of viewport. */
export const STAR_AREA_PER_STAR = 6500;

/** Fraction of the loop over which a single star fades out. */
export const STAR_FADE_WINDOW = 0.015;

/**
 * The sun grows from 1x to (1 + SUN_GROWTH)x over the loop. The curve exponent
 * makes the growth start gently and speed up towards the end.
 */
export const SUN_GROWTH = 3.2;
export const SUN_GROWTH_CURVE = 1.6;

/** How large the sun swells in the moments before the supernova. */
export const SUN_BURST_SCALE = 16;

/** Supernova timing, in milliseconds. */
export const NOVA_BLAST_MS = 1500;
export const NOVA_HOLD_MS = 350;
export const NOVA_FADE_MS = 1800;

/** True when the visitor has asked their system to reduce motion. */
export const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
