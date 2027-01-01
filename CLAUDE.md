# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`@aaryaai/brand` is not an application — it's a tiny, dependency-free CSS/JS
design-tokens package shared across the Aarya vertical family
(ajch_platform = main platform, Spark = kids, Compass = non-technical
professionals, with more verticals expected). There is no build step, no
lint config, no test suite, and no package manager lockfile — the entire
package is four hand-written files under `tokens/`. Treat any edit here as
a change to a public contract consumed by multiple other repos, not as
application code.

Consumers pull it as a **git dependency**, not an npm-published package:
`"@aaryaai/brand": "github:ajeetchouksey/ajch_brand#main"`. There's no
registry publish step — pushing to `main` *is* the release. Consumers then
do `@import "@aaryaai/brand/tokens/index.css";` in their own `src/index.css`,
and/or `import { AARYA_COLORS } from '@aaryaai/brand/tokens/tokens.js'` in JS.

## Working in this repo

There's nothing to build, lint, or test. Verify changes by reading the CSS/JS and checking
them against `docs/BRAND.md`.

`tokens/tokens.js` is deliberately plain `.js`, not `.ts` — this package is
consumed via a raw git dependency, and Vite's dependency pre-bundler expects
pre-built JS in `node_modules`, not TypeScript to compile. Don't convert it.

## The brand itself

`docs/BRAND.md` is the one rulebook for AaryaAI: name, voice, logo, colour, type and
shape. Read it before changing anything here, and change it in the same pull request when
a rule changes. Two sets of styles live in this repo:

- **`ui/` is the current brand** (indigo, Instrument Sans, one colour per section). New
  work starts here.
- **`tokens/` is the earlier look** (violet palette, Inter, dark ground). Spark, Compass and the
  finance manager import it from `#main`, so a change reaches them straight away. Keep it
  as it is, and don't start anything new on it.

The dark glass components (`GlassCard`, `Badge`, ...) are copied in each older site and are
being replaced by `ui/`. Don't move them into this package.

## File map

- `tokens/colors.css` — primitive palette + `--aarya-bg`, `--aarya-accent` /
  `--aarya-accent-2` (default = ajch_platform's values), `--aarya-gradient`.
- `tokens/typography.css` — `--aarya-font-sans` only.
- `tokens/index.css` — single entry point, just imports the two files above.
- `tokens/tokens.js` — the same colors as a plain JS object (`AARYA_COLORS`,
  `AARYA_BG`, `AARYA_FONT_SANS`) for contexts that can't use `var()` (inline
  styles, icon `color` props, chart libraries).
- `docs/BRAND.md` — the brand rulebook, and how to use `ui/` and `tokens/`.

## Shared UI (`ui/`)

Since 0.2.0 the package also ships React components for landing pages
(`ui/index.js`, `ui/ui.css`, `ui/art.js`, `ui/verticals.css`), first used by
`ajch_platform`. Same rules as `tokens/`: hand-written, no build step, plain
`.js` with `createElement` instead of JSX, types by hand in `ui/index.d.ts`.
Keep every class prefixed `aa-` and every rule under `.aa-page`, so the
stylesheet can't affect a consumer's existing pages. Drawings in `ui/art.js` are
fixed SVG strings; never build them from props or content. See "Using the shared UI" in
`docs/BRAND.md`. `tokens/` is unchanged and still what Spark and Compass import.
