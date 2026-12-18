/**
 * A repeating countdown. Time is measured from performance.now() rather than
 * by counting interval ticks, so it stays accurate even when the browser
 * throttles timers in a background tab.
 *
 * @param {Object} options
 * @param {number} options.seconds            Length of one loop.
 * @param {(remaining: number) => void} options.onTick   Called about once a second.
 * @param {() => void} [options.onReset]      Called each time a new loop begins.
 * @returns {() => void} A function that stops the loop.
 */
export function createLoop({ seconds, onTick, onReset }) {
  const startedAt = performance.now();
  let lap = 0;

  function tick() {
    const elapsed = (performance.now() - startedAt) / 1000;
    const currentLap = Math.floor(elapsed / seconds);

    if (currentLap !== lap) {
      lap = currentLap;
      onReset?.();
    }

    onTick(seconds - (elapsed - currentLap * seconds));
  }

  tick();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}
