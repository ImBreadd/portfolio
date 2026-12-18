/**
 * @typedef {Object} Loop
 * @property {() => void} tick          Recalculate and call onTick now.
 * @property {() => number} remaining   Seconds left in the current loop.
 * @property {(seconds: number) => void} advance   Jump forward in time.
 * @property {() => void} stop          Stop the once-a-second timer.
 */

/**
 * A repeating countdown. Time is measured from performance.now() rather than
 * by counting interval ticks, so it stays accurate even when the browser
 * throttles timers in a background tab. Meditating works by advancing the
 * clock, which is why elapsed time is "real time plus skipped time".
 *
 * @param {Object} options
 * @param {number} options.seconds            Length of one loop.
 * @param {(remaining: number) => void} options.onTick   Called about once a second.
 * @param {() => void} [options.onReset]      Called each time a loop ends.
 * @returns {Loop}
 */
export function createLoop({ seconds, onTick, onReset }) {
  const startedAt = performance.now();
  let skipped = 0;
  let lap = 0;

  const elapsed = () => (performance.now() - startedAt) / 1000 + skipped;

  function remaining() {
    const e = elapsed();
    return seconds - (e - Math.floor(e / seconds) * seconds);
  }

  function tick() {
    const e = elapsed();
    const currentLap = Math.floor(e / seconds);

    if (currentLap !== lap) {
      lap = currentLap;
      onReset?.();
    }

    onTick(seconds - (e - currentLap * seconds));
  }

  tick();
  const timer = setInterval(tick, 1000);

  return {
    tick,
    remaining,
    advance(extraSeconds) {
      skipped += extraSeconds;
    },
    stop() {
      clearInterval(timer);
    },
  };
}
