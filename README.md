# JavaScript Training Hub

A beginner-friendly site for learning JavaScript basics through short lessons, runnable examples and a self-marking quiz. Built with plain HTML, CSS and JavaScript: no frameworks and no build step.

**Live demo:** https://olakhaled2323.github.io/js-training-hub/

![Home page](docs/home.png)

| Runnable examples                    | Self-marking quiz                          |
| ------------------------------------ | ------------------------------------------ |
| ![Example dialog](docs/examples.png) | ![Quiz with marked answers](docs/quiz.png) |

## Features

- **Lessons**: five topics (input, numeric operators, conditions, loops, output). A sidebar highlights the lesson currently on screen.
- **Worked examples**: every example has a **Run** button that runs the code shown above it, using accessible on-page dialogs instead of the browser's `prompt()` and `alert()`. Input is validated, so empty, non-numeric or `Infinity` input gets a friendly message.
- **Quiz**: 15 questions with a live progress bar. On submit it shows the score, marks each answer right or wrong, and highlights the correct option with an explanation.
- **Copy buttons** on every code block.
- **Accessible**: keyboard-friendly dialogs (focus is trapped inside and returns to the button that opened them), a skip link, visible focus styles, screen-reader announcements for results, and support for the OS "reduce motion" setting.
- **Responsive** from phones (375 px) to wide desktops.

## Tech stack

| Area    | Choice                                                                        |
| ------- | ----------------------------------------------------------------------------- |
| Markup  | Semantic HTML5 (`<nav>`, `<article>`, `<fieldset>`/`<legend>`, `<dialog>`)    |
| Styles  | CSS custom properties (design tokens), BEM naming, `:has()`, no frameworks    |
| Scripts | Vanilla JavaScript (ES2022), one namespace object, no dependencies at runtime |
| Hosting | GitHub Pages, served straight from the `main` branch                          |

## Project structure

```
├── index.html          Home page
├── lessons.html        Lessons with topic sidebar
├── examples.html       Runnable examples
├── quiz.html           Quiz (answer key in each question's data-answer)
├── css/
│   ├── base.css        Design tokens, reset, focus styles, animations
│   ├── layout.css      Header, footer, back link, page shells
│   ├── components.css  Buttons, inputs, code blocks, dialog
│   └── pages.css       Page-specific styles
├── js/
│   ├── dom.js          Small DOM helpers; creates the JSHub namespace
│   ├── modal.js        showAlert / showPrompt built on <dialog>
│   ├── copy-code.js    Copy buttons for code blocks
│   ├── home.js         Footer info dialogs
│   ├── lessons.js      Highlights the current topic while scrolling
│   ├── examples.js     Example runners
│   └── quiz.js         Progress, grading and reset
├── assets/             Logo and favicon
└── docs/               README screenshots
```

## Run it locally

Nothing to install. Download or clone the repo and **double-click `index.html`**; it works straight from the file system.

## Design decisions

- **No framework or build step.** The site is four pages and a few hundred lines of JavaScript, so a framework would add more weight than it saves. It deploys as static files and opens by double-click.
- **Plain scripts instead of ES modules.** Browsers block ES modules on `file://`, which would break the site for anyone who downloads it and opens `index.html`. Each file is wrapped in a function that runs immediately (so its variables stay private) and publishes only what other files need on one global object, `JSHub`. Scripts load with `defer`, which keeps them in order.
- **Native `<dialog>` for pop-ups.** `showModal()` provides focus trapping, Esc to close, an inert background and focus restoration, which the first version did by hand. `showPrompt()` returns a Promise, so callers can write `const name = await showPrompt(...)`.
- **The HTML is the single source of truth for the quiz.** Each question carries its answer in `data-answer`, so the question count and answer key are never duplicated in JavaScript.
- **Safe DOM updates.** All dynamic text goes through `textContent`, never `innerHTML`, so user input can't inject HTML (XSS).
- **Styling stays in CSS.** JavaScript toggles BEM modifier classes (`question--wrong`, `score--pass`) instead of setting colors inline. Colors, radii and timing are CSS variables.
- **Event delegation.** One listener on a parent handles all the "Run" and footer buttons, matched through `data-*` attributes.

## What I learned

- Refactoring a working project in small, tested steps, and checking each step with automated browser tests and before/after screenshots.
- How much accessibility comes free from the right element (`<button>`, `<fieldset>`, `<dialog>`) compared with rebuilding it in JavaScript.
- Organizing CSS with design tokens and BEM so that changes stay local and predictable.
- Edge cases in simple code: a counting loop like `i <= start + 5` never ends for very large numbers, because `start + 1 === start` once floating-point precision runs out.

## Future improvements

- Save quiz progress in `localStorage` so a refresh doesn't lose answers.
- Shuffle questions and answer order on each attempt.
- Syntax highlighting for code blocks.
- More topics (functions, arrays, objects) with matching quiz sections.
- Automated end-to-end tests in CI (for example with Playwright).
