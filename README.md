# Andela ‘Ange’ Keres | Portfolio

The source code for my personal portfolio site. It presents my experience, projects, skills and the websites I have built, and it is designed to be read quickly while still having a distinct personality.

**Live site:** https://ImBreadd.github.io/portfolio/

The site is a small, dependency-free static project: HTML, CSS and vanilla JavaScript (ES modules), hosted on GitHub Pages.

## Contents

- [Overview](#overview)
- [Design](#design)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Development process](#development-process)
- [Accessibility and performance](#accessibility-and-performance)
- [Known limitations](#known-limitations)
- [Run it locally](#run-it-locally)
- [Customising](#customising)

## Overview

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Introduction, projects, experience, skills and contact details |
| Live projects | `live-projects.html` | The live websites I built from start to finish, each with a link |

Both pages share the same stylesheets and scripts, so the design stays consistent and a change in one place applies everywhere.

## Design

### Concept: a portfolio as a solar system

The visual theme is space, inspired by the mood of [Outer Wilds](https://www.mobiusdigitalgames.com/outer-wilds.html): hand-built worlds, warm firelight against a cold sky, and a small time loop. It takes the atmosphere only; no game assets, names or artwork are used.

- **Navigation as orbits.** The hero contains an animated solar system. Each planet is a real link to a section (home page) or to one of the live sites (live projects page), so the metaphor does useful work and is not just decoration. Regular text navigation is also provided.
- **The loop timer.** A small 22-minute countdown sits in the corner. When it reaches zero the screen flashes white and the loop restarts.
- **Stars that burn out.** Each star in the background is given a random moment in the loop at which it fades away, so the sky slowly empties as the loop runs, then refills on restart.
- **The quantum moon.** A moon sits in the background and teleports to a new position every time it scrolls out of view, so it can never be caught moving.
- **The campfire.** A flickering ember in the footer marks the contact section.

### Colour

A dark navy night sky with warm and cool accents. The palette is defined once as custom properties in [`css/tokens.css`](css/tokens.css).

| Token | Value | Used for |
| --- | --- | --- |
| `--bg` | `#060914` | Page background |
| `--bg-glow` | `#141c46` | Soft glow at the top right of the page |
| `--ink` | `#f3e9d2` | Main text (a warm cream, softer than pure white) |
| `--muted` | `#9aa3c0` | Secondary text and dates |
| `--ember` | `#ff8a3d` | Primary accent: buttons, timeline markers, campfire |
| `--teal` | `#5fd4d0` | Links and section labels |
| `--sand`, `--ice`, `--rust`, `--violet` | `#e9c98a`, `#9fc2ff`, `#c96a3b`, `#b9a6ff` | Card accents and planet colours |

Orange and teal are near-opposites on the colour wheel, so they stay distinct against the dark background. Each card takes one accent through a single `--c` custom property, which keeps the page varied without a loud palette.

### Typography

Three families from [Google Fonts](https://fonts.google.com/), each with one role:

| Role | Font | Why |
| --- | --- | --- |
| Headings | [Fraunces](https://fonts.google.com/specimen/Fraunces) | A warm, characterful serif that gives the page a hand-made feel |
| Body | [DM Sans](https://fonts.google.com/specimen/DM+Sans) | Clean and highly readable at paragraph sizes |
| Labels, dates, small details | [DM Mono](https://fonts.google.com/specimen/DM+Mono) | A technical accent that suits a developer portfolio |

Headings scale fluidly with [`clamp()`](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp), and body text is capped at `62ch` so lines stay comfortable to read.

### Layout

- A single centred column up to `64rem` wide, with a `1.25rem` gutter.
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout) for the hero, the project cards and the skill groups. Flexbox for navigation, buttons and chips.
- Built mobile first. Layouts widen at `40rem`, `48rem` and `56rem`.
- Safe-area insets are respected with [`env()`](https://developer.mozilla.org/en-US/docs/Web/CSS/env) so content does not sit under phone notches.

## Tech stack

| Layer | Technology | Notes |
| --- | --- | --- |
| Markup | HTML5 | Semantic landmarks (`nav`, `header`, `main`, `section`, `footer`) |
| Styling | CSS3 | [Custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties), Grid, Flexbox, `clamp()`, `aspect-ratio`, `@media (prefers-reduced-motion)` |
| Scripting | JavaScript (ES2020+) | Vanilla [ES modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules), no framework and no bundler |
| Starfield | [Canvas 2D API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) | Drawn on a fixed full-screen canvas |
| Solar system | Inline SVG with [SMIL](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/animateTransform) (`animateTransform`) | Orbits animate without JavaScript |
| Moon behaviour | [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) | Detects when the moon leaves the viewport |
| Timing | [`performance.now()`](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) | Keeps the loop accurate when the tab is in the background |
| Fonts | Google Fonts | Fraunces, DM Sans, DM Mono |
| Hosting | [GitHub Pages](https://docs.github.com/en/pages) | Deployed straight from the `main` branch |
| Documentation | [JSDoc](https://jsdoc.app/) comments | Types and intent documented in the modules |

There are no runtime dependencies, no package manager and no build step. What is in the repository is exactly what is served.

## Architecture

```
.
├── index.html              Home page
├── live-projects.html      Live websites
├── assets/
│   └── favicon.svg
├── css/                    Loaded in this order by both pages
│   ├── tokens.css          Colours, fonts and layout constants
│   ├── base.css            Reset, document defaults, element typography
│   ├── layout.css          Wrapper, nav, hero, sections, footer
│   ├── components.css      Buttons, cards, timeline, skill chips
│   ├── solar-system.css    Hero SVG styling
│   └── effects.css         Starfield, moon, loop timer, supernova flash, campfire
└── js/                     ES modules, entry point is main.js
    ├── main.js             Finds the page elements and wires the modules together
    ├── config.js           Constants (loop length, star density, reduced motion)
    ├── utils.js            Pure helpers: clamp, randomBetween, formatClock, debounce
    ├── starfield.js        Canvas starfield whose stars fade out over the loop
    ├── loop.js             Drift-free repeating countdown
    ├── nova.js             White flash when the loop restarts
    ├── quantum-moon.js     Moon that teleports whenever it leaves the viewport
    └── solar-system.js     Pauses the SVG orbits for reduced-motion visitors
```

### CSS

The stylesheets are layered from general to specific, and each file has one responsibility. They are loaded as separate `<link>` tags in that order.

- **Tokens first.** Every colour, font and size constant is a custom property. Changing the theme means editing one file.
- **BEM-style naming.** Class names such as `.card__tag` and `.btn--primary` make the markup self-describing and keep specificity low and flat.
- **Accent modifiers.** Classes like `.accent-teal` set one `--c` property, and components read it. A new accent colour is one line.
- **Motion rules sit beside the animations** they affect, so reduced-motion behaviour is easy to audit.

### JavaScript

Each module does one job and exports small functions. [`main.js`](js/main.js) is the only file that touches the page's element IDs.

```mermaid
graph TD
  main[main.js] --> config[config.js]
  main --> utils[utils.js]
  main --> starfield[starfield.js]
  main --> loop[loop.js]
  main --> nova[nova.js]
  main --> moon[quantum-moon.js]
  main --> solar[solar-system.js]
  starfield --> config
  starfield --> utils
  nova --> config
  moon --> utils
```

Notable implementation details:

- **Drift-free timer.** [`loop.js`](js/loop.js) derives the remaining time from `performance.now()` on every tick instead of counting ticks. Browsers throttle timers in background tabs, so a counter would run slow; this approach stays correct.
- **Star fading.** Each star stores the loop progress at which it disappears (`dieAt`). On each redraw its opacity is a clamped linear ramp, which gives a smooth fade with no per-star timers.
- **Resize handling.** The starfield re-seeds only when the viewport *width* changes. On mobile, the address bar showing and hiding changes only the height, and re-seeding then would make the stars visibly jump.
- **Teleport logic.** [`quantum-moon.js`](js/quantum-moon.js) picks a position just above or below the viewport, clamps it to the document, and only accepts it if it is fully off screen. If no valid position is found after a number of attempts, the moon stays where it is.
- **Pure helpers.** Anything without side effects (`clamp`, `formatClock`, `debounce`) lives in [`utils.js`](js/utils.js) so it can be tested in isolation.

## Development process

1. **Content first.** I started from my CV and wrote the page content as plain, factual copy before any styling, so the design would serve the content and not the other way around.
4. **Progressive enhancement.** The content and navigation work without JavaScript. The scripts only add the starfield, loop timer and moon.
5. **Plain deployment.** There is nothing to compile, so the repository is deployed as-is to GitHub Pages.

## Accessibility and performance

**Accessibility**

- Semantic HTML landmarks and a logical heading order.
- A visible [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) outline on all interactive elements, including the planets in the SVG.
- Decorative layers (starfield, moon, flash overlay, timer) and the campfire are marked `aria-hidden`.
- Planet links have `aria-label`s, and the SVG is described with `role="group"` and a label.
- Visitors who set [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) get no smooth scrolling, no campfire flicker, no button hover motion, a still solar system and no screen flash.
- Colours were chosen for strong contrast between text and background, but I have not run a formal [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) audit.

**Performance**

- No frameworks, libraries or images. The pages are small and the scripts are a few kilobytes.
- The only external request is Google Fonts, loaded with `preconnect` and `display=swap`.
- The starfield is drawn on a single canvas and redrawn about once a second, not every frame.
- Animations that can run in CSS or SVG do, instead of in JavaScript.

## Known limitations

- **Local testing needs a server.** Browsers block ES modules on `file://` URLs, so the effects will not run if you double-click `index.html`. The content still displays. See [Run it locally](#run-it-locally).
- **Google Fonts is an external dependency.** The site falls back to Georgia and system sans-serif if it cannot load. Self-hosting the fonts would remove the third-party request.
- **SMIL animation.** The orbit animation uses SVG SMIL, which current browsers support but which is less commonly used than CSS animation.
- **Hand-maintained content.** Projects and experience are written directly in the HTML. That keeps the site simple, but it means content changes need an HTML edit.
- **Not formally audited.** I have not run automated accessibility or performance audits against the finished site.

## Run it locally

The scripts are ES modules, so serve the folder over HTTP instead of opening the file directly. With Python's built-in [`http.server`](https://docs.python.org/3/library/http.server.html):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Customising

**Change the colours or fonts.** Edit the custom properties in [`css/tokens.css`](css/tokens.css).

**Change the loop length, star density or flash duration.** Edit [`js/config.js`](js/config.js). `LOOP_SECONDS` is 22 minutes by default.

**Add a project card.** Copy an existing card in `index.html` and pick an accent class:

```html
<article class="card accent-teal">
  <div class="card__tag">Category</div>
  <h3>Project name</h3>
  <p class="card__stack">Tech · Tech · Tech</p>
  <ul>
    <li>What it does.</li>
  </ul>
</article>
```

Available accents are `accent-ember`, `accent-teal`, `accent-sand`, `accent-ice`, `accent-rust` and `accent-violet`. Add `card--wide` to make a card span the full width.

**Add a live site.** Copy a card in the `card-grid` on `live-projects.html`. To add a matching planet, add another `<g>` group to the SVG in the hero with its own orbit radius and period, and link it to the card's `id`.
