/** How far into the viewport an element must be before it appears, in px. */
const REVEAL_OFFSET = 40;
/** Delay between elements that appear together, in ms. */
const STAGGER = 80;

/**
 * Fade elements up into place the first time they are scrolled into view.
 *
 * Only elements below the fold are hidden, and only from here, so nothing
 * flickers on load and everything stays visible without JavaScript. The classes
 * are removed afterwards, leaving the element's own styles untouched.
 *
 * @param {Iterable<HTMLElement>} elements
 */
export function initReveal(elements) {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, index) => {
          observer.unobserve(target);
          target.style.transitionDelay = `${index * STAGGER}ms`;
          target.classList.add("is-revealed");
        });
    },
    { rootMargin: `0px 0px -${REVEAL_OFFSET}px 0px` }
  );

  for (const element of elements) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add("reveal");
    element.addEventListener("transitionend", function done(event) {
      if (event.target !== element || event.propertyName !== "translate") return;
      element.removeEventListener("transitionend", done);
      element.classList.remove("reveal", "is-revealed");
      element.style.transitionDelay = "";
    });
    observer.observe(element);
  }
}
