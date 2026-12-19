/** Taller content takes longer, so it never rushes past. In ms. */
const durationFor = (height) => Math.min(350 + height * 0.45, 750);
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

/**
 * Animate a <details> element open and closed. Browsers show and hide the
 * content instantly, so this animates the height of the element that follows
 * the summary. Clicking again midway reverses from wherever it has got to.
 * Without JavaScript the <details> still works, just without the animation.
 *
 * @param {HTMLDetailsElement} details
 */
export function initDisclosure(details) {
  const summary = details.querySelector("summary");
  const body = summary?.nextElementSibling;
  if (!body?.animate) return;

  /** @type {Animation | undefined} */
  let animation;

  summary.addEventListener("click", (event) => {
    event.preventDefault();
    const opening = !details.open || details.classList.contains("is-closing");

    // Where the content is right now, including partway through an animation.
    const from = details.open
      ? { height: `${body.getBoundingClientRect().height}px`, opacity: getComputedStyle(body).opacity }
      : { height: "0px", opacity: 0 };

    animation?.cancel();
    details.open = true;
    details.classList.toggle("is-closing", !opening);
    const to = opening
      ? { height: `${body.getBoundingClientRect().height}px`, opacity: 1 }
      : { height: "0px", opacity: 0 };

    body.style.overflow = "hidden";
    const current = body.animate([from, to], { duration: durationFor(body.scrollHeight), easing: EASING, fill: "forwards" });
    animation = current;
    current.onfinish = () => {
      if (!opening) details.open = false;
      details.classList.remove("is-closing");
      body.style.overflow = "";
      current.cancel(); // hand the height back to the stylesheet
    };
  });
}
