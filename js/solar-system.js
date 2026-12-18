/**
 * The orbits are SMIL animations inside the SVG. Visitors who prefer reduced
 * motion get the same picture, held still.
 *
 * @param {SVGSVGElement | null} svg
 * @param {boolean} reduceMotion
 */
export function initSolarSystem(svg, reduceMotion) {
  if (svg && reduceMotion) svg.pauseAnimations?.();
}
