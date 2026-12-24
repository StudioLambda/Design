---
name: css-styling
description: Visual language and CSS rules, taken from erik.cat. Use when writing or reviewing any .css file, choosing a color, size, radius, shadow or motion, adding a design token, or judging whether a component looks right.
---

# CSS and visual language

Values and token names are in [references/tokens.md](references/tokens.md). Read it before writing a
value.

## The look

**Black, white and opacity.** Hierarchy comes from the strength of one ink, from weight and from
space. There is no accent color. Color belongs to the content, such as photographs, and to two
meanings: rose for errors, irreversible actions and someone offline, amber for warnings
and someone away.

- **Fills over borders.** A control is a soft fill. Edges come from a half-pixel ring inside a shadow.
- **Two raised surfaces.** _Glass_ floats above content that moves behind it, such as a bar. _Panel_
  is opaque and holds content, such as code or a dialog. Everything else is flat.
- **Nested corners.** Inner radius is the outer radius minus the padding: 18px with 6px padding holds
  12px controls.
- **One highlight that moves.** A group of choices has a single thumb that slides to the current one.
  The rows of a table share one hover fill in the same way, anchored to the row in CSS. See
  `Table.module.css`.
  A Header has a second, fainter one, which follows the scroll over the links with a `section`.
- **Selected** is ink on background, inverted. Hover is one step stronger fill.
- **Quiet type.** Weights 400, 500 and 600. Large text is tight, body is 17px at 1.5.
- **Motion explains.** It shows where something came from or went, then stops.

## Writing the CSS

Each component has a CSS Module: `Button.module.css` beside `Button.tsx`.

- **Wrap everything in `@layer λ.components`.** The order is `λ.tokens, λ.base,
  λ.components`. An app's own unlayered CSS then always wins, so `!important` is never needed.
- **Name classes by role**: `.root` for the outer element, then `.label`, `.icon`, `.panel`.
- **Win over another component with a stronger selector**, such as `.root > .title` or `.root[class]`,
  and never by coming later: an app that imports a few components gets their styles in any order.
- **Style state through attributes**: `[data-variant='solid']`, `[aria-current]`, `[aria-busy='true']`,
  `:disabled`. The accessible state and the visible state are then the same thing.
- **Nest one level**, for states and media queries of the same element.
- **Use tokens for every color, radius, shadow, duration and easing.** A one-off size may be literal.
- **Component variables start with `--_`** when private. Public ones are `--λ-button-*`, and are
  documented on the props interface.
- **Use logical properties**: `margin-inline`, `padding-block`, `inset`.
- **Leave outer margin and width to the parent.** `Stack` and `Grid` are the only ones that put space
  between others, and `Box` and `Container` give things a width.
- **Give a surface a transparent 1px border.** Forced colors removes fills and shadows, and the border
  then shows.
- Put hover styles in `@media (hover: hover)`.
- Pass dynamic numbers as custom properties in `style`, and compute in CSS.
- CSS Modules scopes class and `@keyframes` names, and classes inside `::view-transition-*()`. It
  leaves `anchor-name` and `view-transition-name` global, so derive those from `useId` or props.

```css
@layer λ.components {
  .root {
    min-height: var(--λ-size-target);
    border-radius: var(--λ-radius-control);
    background: var(--λ-color-fill);

    &[aria-busy='true'] {
      color: var(--λ-color-soft);
    }
  }
}
```

## Responsive props

A layout prop such as `gap` or `columns` takes one value or `{ base, medium, wide }`, with the type
`Responsive` from `src/responsive.ts`. `medium` is 32rem and `wide` is 56rem.

- **The room is that of the nearest container**, never of the component itself, and of the window when
  there is no container. AppShell, Container, GridItem and the stage of a Tile are containers.
- `toVariables` writes the values as custom properties in `style`, and the shared class of
  `Responsive.module.css` picks one as `--_gap`. The component reads only that. A new responsive
  property goes in both files.
- **Make something a container only when its width comes from outside.** A size container has no width
  of its own, so it collapses in a flex row.
- Keep a longhand such as `animation-timeline` out of a rule with its shorthand. The build merges the
  two into something that browsers drop.

## Browser support

Use what is Baseline, including newly available: nesting, `light-dark()`, `@starting-style`, popover,
anchor positioning, `<details name>`, invoker commands, same-document view transitions. A feature
newer than about a year that a component cannot work without also gets a small script for the
browsers that lack it: see `src/followAnchor.ts` and `src/components/DialogFallback.tsx`. A feature
outside Baseline, such as `interpolate-size` or customizable `<select>`, is allowed as an enhancement
when the component still works without it. Check status at [webstatus.dev](https://webstatus.dev).

## Held controls

A control changes shape while it is held, and finishes the change when it is let go: the thumb of a
switch stretches towards where it will go, and a button shrinks a little. Do it in CSS with `:active` and `--λ-motion-glide`. Leaving
with the pointer undoes it, and reduced motion leaves it out. `Choice.module.css` has the pattern.

A button answers within 100ms (`--λ-motion-press`) and comes back slower. Never undo a scale with
`:not(:hover)` on the element that shrinks: it moves away from a pointer at its edge and flickers.

## Things that come and go

- **From where it belongs.** A popover or tooltip grows out of its control (`src/growFromAnchor.ts`),
  and a tab panel or a month comes in from the side it is on.
- **Leaving is faster than coming**, and what leaves keeps its content until it is gone.
- **A change can be interrupted.** What turns around does so from where it is.
- **What appears makes its own room** when there is something below it, such as the error of a field.
- **Loading shows at once.** The spinner or the dimming starts with the press, with no
  `transition-delay`.
- **What waits comes in softly and leaves softly**, such as the label of a busy button.
- **Everything of one kind moves alike.** Chevrons turn with `--λ-motion-glide`, and every layer
  over the page has the same veil and blur. Only Lightbox covers the page, because nothing should
  compete with a picture.

## Accessibility

- Targets are at least 44px high.
- Focus is a 2px ink outline, offset by 2px, on `:focus-visible`.
- Something that stays in view, such as Header, sets a `scroll-padding` on the page so that it never
  covers the focus. What is inside it then needs the opposite `scroll-margin`, or the page scrolls
  each time one of its own links gets the focus.
- **Fills are too faint to carry meaning alone.** The thumb has a contrast of 1.25:1 in light and
  1.7:1 in dark. Pair a selected state with weight, ink strength, an icon or inversion.
- Under `prefers-reduced-motion: reduce`, remove movement and keep instant or opacity changes. This
  includes `::view-transition-*`.
- Under `prefers-reduced-transparency: reduce`, glass becomes the plain background.
- Check `forced-colors: active`: fills and shadows disappear there, so a control needs a border.

## Done when

- [ ] Checked in light, dark, reduced motion and forced colors.
- [ ] Checked at 320px wide and with 200% text.
- [ ] No raw color, duration or easing outside the tokens file.
