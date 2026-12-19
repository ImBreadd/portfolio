/** Near the top of the page the button always shows, in px. */
const TOP_ZONE = 80;
/** Ignore scroll movements smaller than this, in px. */
const MIN_SCROLL = 6;

/**
 * Dropdown menu. CSS already opens it on hover; this adds click, tap and
 * keyboard support by toggling aria-expanded on the button. The button slides
 * away when scrolling down and returns when scrolling up.
 *
 * @param {HTMLElement} menu  Wrapper containing the button and its list of links.
 */
export function initMenu(menu) {
  const button = menu.querySelector("button");
  if (!button) return;

  const setOpen = (open) => button.setAttribute("aria-expanded", String(open));
  const isOpen = () => button.getAttribute("aria-expanded") === "true";

  button.addEventListener("click", () => setOpen(!isOpen()));
  menu.addEventListener("mouseleave", () => setOpen(false));
  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) setOpen(false);
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    button.focus();
  });
  menu.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    setOpen(false);
    setHidden(true); // get out of the way of the section being jumped to
  });
  document.addEventListener("pointerdown", (event) => {
    if (!menu.contains(event.target)) setOpen(false);
  });

  const canHover = window.matchMedia("(hover: hover)");
  const setHidden = (hidden) => menu.classList.toggle("is-hidden", hidden);
  const inUse = () =>
    isOpen() ||
    (canHover.matches && menu.matches(":hover")) ||
    menu.querySelector(":focus-visible") !== null;

  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = Math.max(window.scrollY, 0);
      if (y > TOP_ZONE && Math.abs(y - lastY) < MIN_SCROLL) return;
      if (y <= TOP_ZONE || y < lastY) setHidden(false);
      else if (y > lastY && !inUse()) setHidden(true);
      lastY = y;
    },
    { passive: true }
  );
}
