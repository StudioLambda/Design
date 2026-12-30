---
name: design-validation
description: The gates that every new component and every visual change has to pass before it is done. Use when adding or changing a component, an example, a page or a token, when reviewing one, or when asked to audit or polish the design.
---

# Validating a design change

A change is done when it has passed every gate below, in this order. The cheap ones come first, and each
one catches what the one before cannot see.

## Who wins

The skills of this project (`css-styling`, `react-components`, `code-style`, `testing`) decide. The
installed ones find problems, and never bring in a look of their own. When one of them asks for an accent
color, a new shade, a card or a library, leave that part out. When it finds a rule of ours that is wrong, change the rule in
its skill in the same change, and say so.

## 1. Before writing

1. Look for a component that already does it, or that needs one plain prop to do it.
2. Write down the job of the view in one sentence. What does not serve it stays out.
3. Load `css-styling`, and answer its questions about surfaces.

## 2. The gates that run by themselves

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run validate
```

- `npm test` reads every stylesheet. `src/styles/rules.test.ts` and `tokens.test.ts` hold the rules that a program can check:
  layers, tokens, motion, touch, direction of the text.
- `npm run validate` opens every built page in Chrome: axe in light and dark, every dialog and menu open,
  320px, 768px and 1440px, text at 200%, a long word in every example, reduced motion, errors in the
  console. Give it paths to check a few: `npm run validate -- /components/menu/`.
- **Zero findings.** Fix the cause. An exception goes in the list of the check with its reason, never in a
  comment that turns the check off somewhere else.
- A new kind of mistake gets a check, when a program can see it.

`validate` sees only what is on a page, so a new component is not checked until it is on display, with an example for
each state that looks different. A view of an example site that lives after a hash goes in `views` in
`packages/docs/validate.ts`.

## 3. The gates that need eyes and hands

Look at the result in the site, in light and in dark, at 1440px and at 390px. Then load the skill for what changed:

| What changed                        | Skill                       | What to ask it                                       |
| ----------------------------------- | --------------------------- | ---------------------------------------------------- |
| Anything that moves                 | `emil-design-eng`           | Does it need to move? From where? Is it under 300ms? |
| Motion in several components        | `improve-animations`        | An audit, with its findings in order                 |
| Text, sizes or a layout             | `break-ui`                  | Long names, no data, a lot of data, another language |
| A whole page, or a new kind of one  | `impeccable`                | What leads, what supports, and is one size repeated? |
| Focus, roles, keyboard, a new layer | `accessibility-engineering` | The checks by hand that axe cannot do                |

- **Keyboard**: do the whole task without a pointer. The focus is always in view, never lost when what had it
  goes away, and back on the opener when a layer closes.
- **Interruption**: press twice, fast, and turn back halfway. Nothing jumps.
- **Forced colors, reduced motion and reduced transparency**: emulate each one in the developer tools.
- **Touch**: nothing depends on a hover.
- **Balance**: count the surfaces and the `solid` actions in the view. Then take one thing out, and see if
  anyone would miss it.

## 4. Say what was not checked

A screen reader, a real phone and other browsers are not in any of these. Name what nobody tried.
