# @studiolambda/design

A React 19 design system: server-first components, plain CSS, and `motion` as the only runtime dependency. The look comes
from [erik.cat](https://erik.cat) ([ConsoleTVs/erik.cat](https://github.com/ConsoleTVs/erik.cat),
private). The code style comes from [StudioLambda/Query](https://github.com/StudioLambda/Query) and
[StudioLambda/router](https://github.com/StudioLambda/router).

An npm workspace with two packages:

- **`packages/design`** is the library, published as `@studiolambda/design`.
- **`packages/docs`** is the documentation site. It is private, and it is also where components are
  checked by hand.

**Status:** every planned component exists, from the foundation to the data table. CI
releases it on every push to `main` that changes it. [PRODUCT.md](PRODUCT.md) says who this is for and why.

## Principles

1. **The platform first.** Native elements and CSS, then our own small hooks for the gaps.
2. **Server by default.** A component becomes a client component only when it needs to be one.
3. **Never block, never jump.** Async work runs in transitions, and fallbacks keep their size.
4. **Simple, elegant, documented.** Fewer props, less code, a comment for every public symbol.
5. **Space first, cards second.** What people work with, such as a chart, a table or a form, gets a
   surface. What they only read stays on the page, held together by generous space. There are three surfaces and
   three shades, and no others: `css-styling` has them, and the questions to ask before adding a card.

## Skills

Load the matching skill before you write. They hold the rules, and this file does not repeat them.

| Work                                | Skill               |
| ----------------------------------- | ------------------- |
| Any `.ts` or `.tsx`                 | `code-style`        |
| A component or hook, `'use client'` | `react-components`  |
| Any `.css`, or a visual decision    | `css-styling`       |
| A test, or whether to write one     | `testing`           |
| Before a visual change is done      | `design-validation` |

When a decision changes a rule, update the skill in the same change.

`emil-design-eng`, `improve-animations`, `break-ui` and `accessibility-engineering` come from outside, and
`skills-lock.json` says from where. `design-validation` says when to use each one. They never win over the skills above, and are never edited
here. `impeccable` does too, for shaping or polishing a whole page. It lives in `.agents/skills`, where its own
commands look for it, and `.claude/skills` links to it. Its hook is not installed.

## Layout

```
packages/
  design/src/
    components/     Button.tsx, Button.module.css, Button.test.tsx, side by side
    hooks/          useControlled.ts, useFormReset.ts, usePresence.ts
    springs.ts      the spring for scripts and `motion`, and other plain helpers beside it
    responsive.ts   props with a value for each width, with components/Responsive.module.css
    styles/         tokens.css, base.css
    index.ts        the only barrel
    test-helpers.ts
  docs/src/
    entries/        server.tsx, html.tsx, browser.tsx, one per Vite environment
    components/     Document, SiteHeader, SiteFooter, SiteSearch, the sidebars, Gallery, Showcase, Plate, SiteWindow
    examples/       ButtonPreview.tsx, one file for each live example
    posters/        MenuPreview.tsx, what the gallery shows in place of an example
    recipes/        Hero.tsx, one file for each part of a landing page, and the whole
    sites/          landing/, dashboard/, one folder for each example site
    pages/          ButtonPage.tsx, its examples and props
    groups/         forms.ts, one file for each purpose
    catalogue.ts    the groups, in order
    recipes.ts      the recipes, in order
    sites.ts        the example sites, in order
    tokens.ts       reads the tokens from the stylesheet of the library
  docs/validate.ts  opens every built page in a browser and lists what is wrong
```

`design:*` maps to `packages/design/src/*`, and `docs:*` to `packages/docs/src/*`, in both Vite and
TypeScript. Paths in the skills are inside `packages/design` unless they say otherwise.

**A new component goes on display** in three steps:

1. Write `examples/ButtonPreview.tsx`, plus one file for each other thing worth showing. The site runs
   the file and prints its source, so it needs no JSDoc.
2. Write `pages/ButtonPage.tsx` with `Example` and `PropList`. A prop missing from the list is a type
   error.
3. Add it to the group of its purpose in `groups/`. The gallery, the sidebar, the
   search and the page come from there. Give it `keywords` when others know it by another name.

Nothing in the gallery can be pressed, and a piece of it is about 330px wide. When the example needs a press or more
room, add a poster with the same name in `posters/`: it draws the open state, or puts the component in a `Miniature`,
with `Blank` for the rest of the page.

On its own page an example has under 32rem of room, even on a large screen. When the component takes another shape
there, as Sidebar does, set `isWide` on its entry and on each `Example` that has to show the full one.

**A recipe** is a part of a page to copy, such as a hero or the pricing. It is made of components
alone, with no CSS, `style` or `className`, and it is never exported from the library. Write it in
`recipes/`, and add it to `recipes.ts`. `/recipes/` shows all of them at their own size, in the order of a page. When it needs something that a component cannot do, give the
component a plain prop.

**An example site** is a whole page, under the same rules as a recipe. It has a folder in `sites/`, whose
files are all printed in a page of their own, and an entry in `sites.ts`. Its address shows the site alone, and `/examples/` shows it in a window. It is there to find what the library lacks,
and to show how little a page needs: see "Space before everything" in `css-styling`.

The site imports only from `@studiolambda/design`, as an app would. Its icons come from
`lucide-react`, as `<Bell size={18} />`. The library never depends on an icon package: it draws its own few
with the internal `Icon`, and takes any other through a prop. `tokens.ts` is the one exception.

## Commands

Run them from the root: `dev` (the site), `test`, `typecheck`, `lint`, `format`, `format:check`,
`build` (the library, then the site) and `validate` (every built page, in the Chrome of this computer). For one test file, from `packages/design`:
`npx vitest run src/components/Button.test.tsx`.

If `dev` answers with a 500 that says `invalid client reference`, restart it. A new `.module.css` in the library has no styles in `dev`
until another one of them is saved.

Before calling work done, run `format:check`, `lint`, `typecheck`, `test`, `build` and `validate`, all with no
findings. Then look at the component in the site, and go through the gates of `design-validation` that need
eyes and hands.

## Toolchain

tsdown for the library, Vite 8 for the site, TypeScript 7, Vitest 5 with happy-dom, oxfmt, oxlint, npm workspaces, Node 26. The oxfmt and oxlint rules come
from Query.

These choices have reasons that the config files do not show:

- **React `^19.3.0` is the peer range.** `browser` and `<ViewTransition>` arrived in 19.3.
- **The build keeps one file per module** (`unbundle`), ESM only. `'use client'` applies to a
  file, so bundling would merge server and client components.
- **CSS ships twice**: `styles.css` has everything, and `styles/Button.css` has what one component needs.
  `packages/design/stylesheets.ts` writes both after the build. Scripts never import CSS, because Node cannot
  load it on the server. `@tsdown/css` is experimental, so compare the order of the rules in the built file when
  upgrading it.
- **`css.target` is `false`**, and `cssTarget` is `esnext` in the site. The default rewrites `light-dark()`
  into helper variables, which breaks themes set through `color-scheme`.
- **`sideEffects` is `["**/*.css"]`**, so bundlers drop unused components and keep the styles.
- **React Compiler runs through Oxc, with no Babel in the project**, using `oxc-transform-react`. This
  differs from Query and router, so copy no Babel plugin from them. `@vitejs/plugin-react` still marks
  it experimental and accepts a narrow range of `oxc-transform-react`, so upgrade the two together.
- **The library compiles only files that start with `'use client'`.** Compiled code calls a runtime
  that throws in a server component.
- **The compiler is set up in `packages/design/compiler.ts`**, for tsdown and Vitest, so the tests run what
  is published.
- **The site uses the library's source in `dev` and its built files in `build`.** So `dev` updates
  live, and `build` proves that the published package renders on the server. A missing `'use client'`
  passes the library build and fails only there.
- **`dev` joins the library's styles and skips its index**, through two small plugins in
  `packages/docs/vite.config.ts`. Vite serves every module on its own, so a visit took over 350 requests,
  and the payload carried a stack trace for every element. Count the requests after changing either.
- **`styles.d.ts` is there** because TypeScript rejects the import of a stylesheet that has no types.
- **The site is static.** The build writes the HTML and the React Server Components payload of each
  page, so any host can serve it. It has no server, so examples use client functions as actions.

## Decisions

| Question  | Choice           | Why                                                                                          |
| --------- | ---------------- | -------------------------------------------------------------------------------------------- |
| Styling   | CSS Modules      | `@scope` limits where a selector matches, but class names stay global and can still collide  |
| Behaviour | Native platform  | We own the keyboard and focus work                                                           |
| Motion    | CSS, then motion | `motion` weighs over 60 KB, so it is only for drags and lists that make room, such as toasts |
| Tests     | happy-dom only   | Speed. `validate` opens the built site in a real browser, and animation is checked by hand   |
| Fonts     | None shipped     | Apps set `--λ-font-sans`                                                                     |

## Git and releases

[Conventional Commits](https://www.conventionalcommits.org). A push to `main` runs every check, and then
`.github/workflows/main.yml` publishes the library when a commit since the last tag calls for it.

- **Only commits that touch `packages/design` count**, and only `feat`, `fix`, `perf`, `refactor` and
  `revert`, or any type with a `!`. The site and the tooling never release. `cliff.toml` holds these rules.
- **git-cliff picks the version and writes `CHANGELOG.md`.** Never edit either by hand.
- **npm trusts the workflow through OIDC**, so there is no token. It matches the repository and the file
  name, so renaming either breaks publishing until it is set again on npm.
- **It publishes before it pushes the tag.** When npm refuses, nothing has changed and the job can run
  again.

## Hosting

Cloudflare Pages builds the site from `main` and serves it at
[design.λ.studio](https://design.xn--wxa.studio). It has no version. A push deploys it when it
changes either package, the root `package.json`, the lockfile, `tsconfig.base.json` or `.nvmrc`. Those paths
are set in the Pages project, `design`, not in this repository. `lambda-studio.com` and its
subdomains redirect to `λ.studio`, always with a temporary redirect.
