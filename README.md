# Andela Keres | Portfolio

The source code for my personal portfolio site. It presents my experience, projects, skills and the websites I have built, and it is designed to be read quickly while still having a distinct personality.

**Live site:** https://ImBreadd.github.io/portfolio/

The site is a small, dependency-free static project: HTML, CSS and vanilla JavaScript (ES modules), hosted on GitHub Pages.

## Contents

- [Overview](#overview)
  - [Projects and repositories](#projects-and-repositories)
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
| Home | `index.html` | Introduction, experience, personal projects, skills and contact details |
| Work projects | `live-projects.html` | The live commercial websites I built for clients from start to finish, each with a link |
| Moderation bot | `moderation-bot.html` | What the Twitch moderation bot does and how it works, with the live demo embedded |

### Projects and repositories

Each personal project card on the home page links to its source code on GitHub.

| Project | Repository |
| --- | --- |
| Twitch chat moderation bot | [Twitch-Moderation-AI](https://github.com/ImBreadd/Twitch-Moderation-AI) |
| Wireless 3D printer | [WirelessEnder3](https://github.com/ImBreadd/WirelessEnder3) |
| Screen translator | [Screen-translator](https://github.com/ImBreadd/Screen-translator) |
| Public Discord bot | [Public-discord-bot](https://github.com/ImBreadd/Public-discord-bot) |
| Persona 5 Royal weakness game | [P5R-Weakness-guessing](https://github.com/ImBreadd/P5R-Weakness-guessing) |

All pages share the same stylesheets and scripts, so the design stays consistent and a change in one place applies everywhere.

## Design

### Concept: a portfolio as a solar system

The visual theme is space, inspired by the mood of [Outer Wilds](https://www.mobiusdigitalgames.com/outer-wilds.html): hand-built worlds, a small solar system and a time loop. It takes the atmosphere only; no game assets, names or artwork are used.

- **Navigation as orbits.** The hero contains an animated solar system. Each planet is a real link to a section (home page) or to one of the live sites (work projects page), so the metaphor does useful work and is not just decoration. Regular text navigation is also provided in a hamburger menu that opens on hover, click or tap. Its button slides away on scroll down and returns on scroll up.
- **The loop timer.** A small 22-minute countdown sits in the corner. When it reaches zero the loop ends in a supernova and a new one begins.
- **A sun that keeps growing.** The sun in the hero is a glowing orange orb drawn in SVG. It expands slowly over the whole loop, gently at first and faster towards the end, swallowing the inner planets as time runs out. Setting `SUN_GROWTH` to `0` in `js/config.js` keeps it at a fixed size.
- **Stars that burn out.** Each star in the background is given a random moment in the loop at which it fades away, so the sky slowly empties as the loop runs, then refills on restart.
- **Meditating.** Hovering over the timer reveals a "Meditate" prompt. Choosing it fast-forwards the loop in a few seconds: the clock races, the stars go out and the sun swells. It can be stopped early with the Stop button or Escape.
- **The supernova.** When the loop ends the sun swells, a blast of light spreads from it across the whole screen and turns light blue as it expands, the page resets while everything is covered, and the light fades to reveal a new loop.
- **Project cards link to the code.** Each project on the home page has a "View on GitHub" link to its repository (see [Projects and repositories](#projects-and-repositories)).
- **The quantum moon.** A moon sits in the background and teleports to a new position every time it scrolls out of view, so it can never be caught moving.

### Colour

A dark navy night sky with warm and cool accents. The palette is defined once as custom properties in [`css/tokens.css`](css/tokens.css).

| Token | Value | Used for |
| --- | --- | --- |
| `--bg` | `#060914` | Page background |
| `--bg-glow` | `#141c46` | Soft glow at the top right of the page |
| `--ink` | `#f3e9d2` | Main text (a warm cream, softer than pure white) |
| `--muted` | `#9aa3c0` | Secondary text and dates |
| `--ember` | `#ff8a3d` | Primary accent: buttons and timeline markers |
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
| Supernova | [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) | Sequenced with promises: blast, reset while covered, fade out |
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
├── live-projects.html      Work projects (live commercial websites)
├── moderation-bot.html     Twitch moderation bot, with embedded demo
├── assets/
│   ├── Andela-Keres-CV.pdf  Public CV, linked from the footer
│   └── favicon.svg
├── cv/
│   └── cv.html             Source of the CV; print to PDF to update it
├── css/                    Loaded in this order by every page
│   ├── tokens.css          Colours, fonts and layout constants
│   ├── base.css            Reset, document defaults, element typography
│   ├── layout.css          Wrapper, nav, hero, sections, footer
│   ├── components.css      Buttons, cards, timeline, skill chips, embedded demo
│   ├── solar-system.css    Hero SVG styling and the expanding sun
│   ├── effects.css         Starfield, quantum moon, supernova
│   └── hud.css             Loop timer, Meditate prompt, meditation overlay
└── js/                     ES modules, entry point is main.js
    ├── main.js             Finds the page elements and wires the modules together
    ├── config.js           Constants (loop length, star density, reduced motion)
    ├── utils.js            Pure helpers: clamp, randomBetween, formatClock, debounce
    ├── starfield.js        Canvas starfield whose stars fade out over the loop
    ├── loop.js             Drift-free repeating countdown that can be fast-forwarded
    ├── meditation.js       Time-lapse to the end of the loop, with early stop
    ├── nova.js             The supernova sequence at the end of each loop
    ├── quantum-moon.js     Moon that teleports whenever it leaves the viewport
    ├── solar-system.js     Sizes the sun for the loop and pauses the orbits if motion is reduced
    ├── menu.js             Click, tap and keyboard support for the hamburger menu, shown on scroll up
    ├── disclosure.js       Opens and closes "How it works" smoothly
    └── reveal.js           Fades content in as it is scrolled into view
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
  main --> meditation[meditation.js]
  main --> nova[nova.js]
  main --> moon[quantum-moon.js]
  main --> solar[solar-system.js]
  starfield --> config
  starfield --> utils
  solar --> config
  meditation --> config
  meditation --> utils
  nova --> config
  nova --> utils
  moon --> utils
```

Notable implementation details:

- **Drift-free timer.** [`loop.js`](js/loop.js) derives the remaining time from `performance.now()` on every tick instead of counting ticks. Browsers throttle timers in background tabs, so a counter would run slow; this approach stays correct. Elapsed time is "real time plus skipped time", which is how meditating can fast-forward the loop without a second clock.
- **Meditation.** [`meditation.js`](js/meditation.js) advances the loop's clock along an ease-in-out curve over a few real seconds and redraws each frame. It stops just short of the end and takes the last step itself, so stopping early always leaves time where it got to, and finishing triggers the same end-of-loop path as waiting the full 22 minutes.
- **One path to the supernova.** The loop reports its own end through `onReset`, whether that happens by waiting or by meditating. [`main.js`](js/main.js) freezes the visuals, swells the sun and plays the supernova, and only resets the sky and sun at the moment the screen is fully covered, so the reset is never seen.
- **Supernova.** [`nova.js`](js/nova.js) scales a glowing light-blue disc up from the sun's position until its solid centre covers the farthest corner of the screen (the sun's position is found from the SVG's bounding box, falling back to the screen centre if it has been scrolled away). It uses the Web Animations API, so each stage is a promise and cleanup runs in a `finally` block.
- **Sun growth.** The sun's size is a CSS custom property (`--sun-scale`) that the script updates from the loop's progress; the stylesheet scales the sun around its own centre and smooths the once-a-second updates with a one-second linear transition.
- **Star fading.** Each star stores the loop progress at which it disappears (`dieAt`). On each redraw its opacity is a clamped linear ramp, which gives a smooth fade with no per-star timers.
- **Resize handling.** The starfield re-seeds only when the viewport *width* changes. On mobile, the address bar showing and hiding changes only the height, and re-seeding then would make the stars visibly jump.
- **Teleport logic.** [`quantum-moon.js`](js/quantum-moon.js) picks a position just above or below the viewport, clamps it to the document, and only accepts it if it is fully off screen. If no valid position is found after a number of attempts, the moon stays where it is.
- **Pure helpers.** Anything without side effects (`clamp`, `formatClock`, `debounce`) lives in [`utils.js`](js/utils.js) so it can be tested in isolation.

## Development process

1. **Content first.** I started from my CV and wrote the page content as plain, factual copy before any styling, so the design would serve the content and not the other way around.
2. **Progressive enhancement.** The content and navigation work without JavaScript. The scripts add the starfield, loop timer, sun growth, meditation, supernova and moon; the orbits animate in SVG on their own.
3. **Plain deployment.** There is nothing to compile, so the repository is deployed as-is to GitHub Pages.

## Accessibility and performance

**Accessibility**

- Semantic HTML landmarks and a logical heading order.
- A visible [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) outline on all interactive elements, including the planets in the SVG.
- Decorative layers (starfield, moon, supernova overlay, and timer text) are marked `aria-hidden`.
- The Meditate control is a real `<button>`. It appears when the timer is hovered or focused (so it works from the keyboard), and is always visible on touch screens, which have no hover.
- Planet links have `aria-label`s, and the SVG is described with `role="group"` and a label.
- Visitors who set [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) get no smooth scrolling, no button motion, a still solar system, no sun transitions and no supernova flash. For them, meditating skips straight to the next loop without an animation.
- Colours were chosen for strong contrast between text and background, but I have not run a formal [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) audit.

**Performance**

- No frameworks or libraries, and no images. The scripts are a few kilobytes.
- The only external request is Google Fonts, loaded with `preconnect` and `display=swap`. The moderation bot page also embeds its demo, which loads lazily.
- The starfield is drawn on a single canvas and redrawn about once a second, not every frame. It only redraws every frame during the few seconds of meditation.
- Animations that can run in CSS or SVG do, instead of in JavaScript.

## Known limitations

- **Local testing needs a server.** Browsers block ES modules on `file://` URLs, so the effects will not run if you double-click `index.html`. The content still displays. See [Run it locally](#run-it-locally).
- **Google Fonts is an external dependency.** The site falls back to Georgia and system sans-serif if it cannot load. Self-hosting the fonts would remove the third-party request.
- **The sun spills over the page.** As the loop nears its end, and during the supernova, the sun grows beyond the hero's SVG and glows over nearby text. This is intentional, and it is brief, but it does reduce contrast for a moment.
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

**Change the loop, meditation or supernova.** Edit [`js/config.js`](js/config.js). `LOOP_SECONDS` is 22 minutes by default, `MEDITATION_SECONDS` is how long meditating takes in real time, `SUN_GROWTH` and `SUN_BURST_SCALE` control how large the sun gets, and the `NOVA_*` values set the supernova timing. Star density is `STAR_AREA_PER_STAR`.

**Add a project card.** Copy an existing card in `index.html` and pick an accent class. Put the repository link in the `card__link` anchor:

```html
<article class="card accent-teal">
  <div class="card__tag">Category</div>
  <h3>Project name</h3>
  <p class="card__stack">Tech · Tech · Tech</p>
  <ul>
    <li>What it does.</li>
  </ul>
  <a class="card__link" href="https://github.com/ImBreadd/REPO" rel="noopener">View on GitHub <span aria-hidden="true">↗</span></a>
</article>
```

Available accents are `accent-ember`, `accent-teal`, `accent-sand`, `accent-ice`, `accent-rust` and `accent-violet`. Add `card--wide` to make a card span the full width.

**Add a client site.** Copy a card in the `card-grid` on `live-projects.html`. To add a matching planet, add another `<g>` group to the SVG in the hero with its own orbit radius and period, and link it to the card's `id`.
