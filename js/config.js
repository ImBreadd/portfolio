/**
 * Shared constants. Tweak the behaviour of the effects from one place.
 */

/** Length of one "loop" in seconds. The stars burn out over this period. */
export const LOOP_SECONDS = 22 * 60;

/** How long the white supernova flash stays on screen when the loop restarts. */
export const NOVA_FLASH_MS = 350;

/** One star is drawn per this many square pixels of viewport. */
export const STAR_AREA_PER_STAR = 6500;

/** Fraction of the loop over which a single star fades out. */
export const STAR_FADE_WINDOW = 0.015;

/** True when the visitor has asked their system to reduce motion. */
export const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
