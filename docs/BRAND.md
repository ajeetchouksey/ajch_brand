# AaryaAI brand rulebook

This is the one place that says what AaryaAI looks and sounds like. If another file
disagrees, this one wins. Exact logo geometry, file exports and print rules are kept in
the ideas hub (`ajch_food_for_thoughts/brand/BRAND.md`).

## Who we are

| | |
|---|---|
| Name | AaryaAI |
| Full name | AaryaAI by Ajeet Chouksey |
| For | People building AI agents on Microsoft and Azure, and the people who approve them |
| Promise | Get your AI agent past the demo |
| Belief | The agent does the work, and a person decides |
| Proof | Labs that were run, results that were checked, mistakes corrected in public |

## Name

- Write **AaryaAI**, one word, capital A and capital AI. The logo alone is lowercase.
- Use the **full name** where someone meets us for the first time: site header or footer,
  news feed, profiles, talks, videos.
- Page titles end in `| AaryaAI`. The site name in search data is `AaryaAI`, and every page
  uses the same one.
- Don't use "Aarya", "Aarya AI" or "My AI Learning Hub" as the site's name.
- Other apps keep their own name with "by AaryaAI" beside it: Spark, Compass,
  Deutsch SkillUp, Role Prep.
- Sections are always **Articles, Use cases, Labs, Exams, Tools**. Not Field Notes, HOL Labs
  or Skill Up.

## Voice

A practitioner sharing notes with colleagues.

- Plain and specific. Say what broke, what it cost and what to change.
- Use "I" for Ajeet's own experience, and only for things that happened.
- **Never "free".** It sounds like selling. Say what is open, and give a lab's cost as
  "Azure cost".
- No hype, no made-up numbers, no claim about the size of the community.
- Say when something is simulated or drafted with AI. Write "checked by Ajeet Chouksey"
  only when that check happened, with its date.

## Logo

- A figure forming the letter A inside a hexagon. Use the supplied files. Never redraw,
  recolour, stretch, or add effects.
- Keep clear space of half the hexagon's height on every side.
- Horizontal logo at least 120 px wide, outlined mark at least 24 px. Below that, use the
  solid mark.
- The logo keeps Barlow Condensed. No other text uses it.

## Colour

Values live in `ui/ui.css` and `ui/verticals.css`. Use the variables, never a copied hex code.

- **Indigo leads.** Header, buttons, links and large areas are brand indigo on every page
  of aaryaai.dev. Main `#5b4bd6`, text `#4c3fbd`, dark areas `#2d2b5c`.
- **A section colour marks the section.** It appears on that section's label, icon and
  drawings, not on headers, buttons or whole panels.

  | Section or app | Colour | | Section or app | Colour |
  |---|---|---|---|---|
  | Articles | `#b71971` | | Role Prep | `#9832ae` |
  | Use cases | `#067976` | | Compass | `#036bb9` |
  | Labs | `#047e39` | | Spark | `#856302` |
  | Exams | `#a54b00` | | Deutsch SkillUp | `#c21725` |

- **Gold (`#f7bd4f`) means one thing:** a person decides, or a date matters. Never decoration.
- Text needs a contrast of at least 4.5 to 1 with its background.
- No gradients, glows or glass effects on new pages.

## Type, space and shape

- **Instrument Sans** for headings and text, **IBM Plex Mono** for code.
- Text is at least 16 px. Labels and captions are at least 14 px.
- Rounded corners: 12 to 14 px on controls, 18 to 28 px on panels.
- Light first. Dark follows the visitor's system setting.
- Give things room. If a page feels tight, remove something before making it smaller.

## Not there yet

The rules above are the target. Today these don't follow them:

- Use cases, labs, tools, the exam pages, the old home page, Team, Contribute, Subscribe and the
  profile page on aaryaai.dev still have the old dark look and the old section names.
- Landing pages and articles use the section colour on whole panels.
- Spark, Compass, Deutsch SkillUp, Role Prep and Kids Learner have their own looks. That is
  fine for now; they only need the "by AaryaAI" line.

## Using the shared UI (`ui/`)

`ui/` holds the first shared components: the landing-page set that
`ajch_platform` uses for `/`, `/start/*` and the blog. New pages on any AaryaAI site start
from here.

```css
@import "@aaryaai/brand/ui/ui.css";
```

```jsx
import { Page, Header, Hero, Section, Rows, Faq, Closing, Footer } from '@aaryaai/brand/ui';

<Page vertical="labs">
  <Header section="Labs" links={links} />
  <Hero title="Build it tonight" lead="Four guided labs." actions={[{ label: 'Start', href: '/labs' }]} />
  ...
</Page>
```

- **One colour per vertical.** `vertical` is one of `hub`, `articles`,
  `usecases`, `labs`, `exams`, `roleprep`, `compass`, `spark`, `deutsch`. Each
  colour is brand indigo with only the hue turned (`ui/verticals.css`,
  `ui/verticals.json`). `data-vertical` also works on any element inside a page.
- **Gold means one thing:** a person decides, or a date matters.
- **Nothing leaks.** Every class starts with `aa-` and every rule sits under
  `.aa-page`, so importing `ui.css` changes no existing page.
- **Light and dark** follow the visitor's system; `theme="light"` or `"dark"` on
  `Page` fixes one.
- **Fonts** are two variables on `.aa-page` (`--aa-font`, `--aa-display`). The
  default is Instrument Sans; add it and IBM Plex Mono to the Google Fonts link.
- **Links:** wrap the page in `<LinkProvider component={Link}>` (React Router's
  `Link`) and in-site paths navigate without a reload.
- **Whole pages from data:** `LandingPage` takes one object (hero, one detail
  section, questions, closing) and renders the page.

Components: `Page`, `Header`, `Brand`, `Hero`, `Feature`, `AgentRun`, `Check`,
`Quiz`, `Strip`, `Section`, `Chooser`, `Tiles`, `Tile`, `QuoteTile`,
`FlowLinks`, `PriceList`, `Rows`, `Faq`, `Family`, `Closing`, `Footer`,
`Button`, `Art`, `Flow`, `VerticalIcon`, `LandingPage`. Types are in
`ui/index.d.ts`.

The files are plain JS and CSS with no build step, like `tokens/`. React is a
peer dependency, needed only for `ui/`.

Consumers that use `ui/` should pin a commit (`#<sha>`) instead of `#main`, so a
change here reaches each site only when that site chooses to update.

## Using the older tokens (`tokens/`)

Spark, Compass and the finance manager still import these. They hold the earlier look:
a violet palette, Inter and a dark ground. They stay unchanged so those apps don't break.
Don't start anything new on them.

A site on these tokens may redeclare two properties, `--aarya-accent` and
`--aarya-accent-2`, and only to another colour from `tokens/colors.css`. In use today:
violet-600 and sky-400 on the platform's old pages, amber-400 and emerald-400 on Spark,
blue-700 and sky-400 on Compass.

1. Add the dependency (git-based, no npm publish/registry needed):
   ```json
   "dependencies": {
     "@aaryaai/brand": "github:ajeetchouksey/ajch_brand#main"
   }
   ```
2. `@import "@aaryaai/brand/tokens/index.css";` at the top of your own
   `src/index.css`, before your own rules.
3. Add the Google Fonts `<link>` tags to your `index.html` `<head>`
   (this package ships the CSS var, not the font file — the `<link>`
   still has to be per-repo since it's in `index.html`, not CSS):
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
   ```
4. For JS-side color access (inline styles, icon `color` props), import
   from `tokens/tokens.js` instead of hardcoding hex values:
   ```js
   import { AARYA_COLORS } from '@aaryaai/brand/tokens/tokens.js';
   ```

## Why a git dependency, not an npm-published package

No npm org/registry publish credentials exist for this account today, and
setting one up is unnecessary ceremony for an internal, all-public-repo
family with one maintainer. `github:owner/repo#ref` in `package.json` is
zero-infrastructure and pins to a real commit like any other dependency.
Revisit only if this package needs to be consumed by something outside
the Aarya GitHub org.
