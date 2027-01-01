# @aaryaai/brand

Shared design tokens and UI components for the Aarya vertical family — [ajch_platform](https://github.com/ajeetchouksey/ajch_platform) (main platform), [Spark](https://github.com/ajeetchouksey/ajch_spark) (kids), and Compass (non-technical professionals), with more verticals expected.

[docs/BRAND.md](docs/BRAND.md) is the brand rulebook: name, voice, logo, colour and type,
and how to use this package.

## Contents

- `tokens/`: the earlier look, kept for Spark, Compass and the finance manager
- `tokens/colors.css` — the full primitive color palette + the 2-variable
  extension surface (`--aarya-accent`, `--aarya-accent-2`)
- `tokens/typography.css` — the type family
- `tokens/index.css` — imports both, single entry point
- `tokens/tokens.js` — the same color values as plain JS, for inline
  styles / icon props that can't use `var()`
- `ui/`: shared React components and their stylesheet, one colour per
  vertical. See "Using the shared UI" in [docs/BRAND.md](docs/BRAND.md)
