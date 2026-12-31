---
name: css-styling
description: Visual language and CSS rules, taken from erik.cat. Use when writing or reviewing any .css file, choosing a color, size, radius, shadow or motion, adding a design token, or judging whether a component looks right.
---

# CSS and visual language

Values and token names are in [references/tokens.md](references/tokens.md). Read it before writing a
value.

## The look

**Black, white and opacity.** Hierarchy comes from the strength of one ink, from weight and from
space. The library has no accent color. An app may set one,
`--λ-color-primary`, for the main action and what is chosen. Any other color belongs to the content, such as photographs, and to three
meanings: rose for errors, irreversible actions, someone offline and a number that got worse, amber for
warnings and someone away, and green for a number that got better, which only Trend uses.

- **Space before everything.** A page is made of space and sizes of text, before any surface. Each view
  has one job and one `solid` action, and says each thing once. Give a page a large title, few sizes
  below it, `huge` between its blocks and `section` between its sections. Reach for a surface only when
  space cannot group something. When a page feels full, take things out or give them a view of their
  own: never make them smaller.
- **Fills over borders.** A control is a soft fill. Edges come from a half-pixel ring inside a shadow.
- **Three surfaces, and nothing between them.** Each is as light as the one below it, or lighter, in both
  themes:
  - _Page_ (`--λ-color-page`) is what people read. No shadow and no edge.
  - _Card_ (`--λ-color-card`) is what people work with: a chart, a Table, a form, a price, code. Flat, with
    `--λ-inset-card` inside.
  - _Float_ (`--λ-color-float`) covers something: a dialog, a menu, a toast. The only one with a shadow,
    `--λ-shadow-float`, and with `--λ-inset-float` inside, or `--λ-inset-controls` around a list of controls.

  All have `--λ-radius-surface`. A card never holds a card: use space, or a fill. A float may hold one. A Tile is a card
  only when what it shows needs a frame, such as a photograph: `surface="none"` puts the rest on the page, as in the
  gallery of the site. A Tile that is a card may have one on display, which then takes the color of a float and stays flat. A
  float on a card, such as a ticket on a board, is for pictures of a product only. _Glass_ is apart: a bar
  that content moves behind.

- **Three shades for controls, on any surface.** _Hover_ is the pointer over something with no fill. _Fill_ is
  a control at rest. _Active_ is selected, pressed, the pointer over a fill, the option that Enter takes, a
  line and a track. Two things are too large or too many for active and take fill: a selected row or a
  range of days, and the lines between rows. The main action, and a choice that must stand out, is `--λ-color-solid`: ink, or the
  primary color of the app, with text in the color of the page. Text, lines, focus and charts are always ink. Under the pointer, mix
  a solid with `--λ-color-solid-shift`, as Button does.
  Never mix a shade of your own. When none fits, the design is what to change.
- **Space says what belongs together.** Each step out has a larger gap than the one inside it: `small`
  between a label and its value, `medium` between controls, `large` between the items of a list,
  `huge` between the blocks of a view, cards included, `section` between the sections of a page. When
  unsure, take the larger one. The room inside a component is its own, and does not follow these.
- **A card is for what people work with, and the page for what they read.** Start with everything on the
  page, and ask in this order:
  1. _Is it the only block of the view, or the title, the main numbers or an introduction?_ No card. The
     page is its frame. A small page that stands alone in the middle of the window, such as a sign-in, is the
     exception: all of it is in one card.
  2. _Is it already a surface, or inside one?_ No card. Table, Alert and Dialog bring their own.
  3. _Do people work with it as one thing?_ A card: a chart with its axes and switch, a form, a map, or
     equal options to choose from, such as prices. Its edges say what belongs to it.
  4. _Do people read it from top to bottom?_ No card: notes, people, a feed, a short list, text. A
     button in a row does not change that. Space and a title hold it together.

  Then look at the balance. A view has at most three surfaces, tables included, and a view that is one list has none. When two blocks share a row, the one that people work with has
  the card and its companion has none: `Box padding="surface"` with no `surface` keeps both titles on one
  line. With too many, take the card from what is read most. Never add one only to fill the page.

- **Card titles line up.** Never set the padding of a card with a title: that of the surface is the default, and
  Table and CodeBlock have the same. Put a `Section` with `titleSize="body"` in it. Its controls have
  `size="small"`.
- **Three sizes.** A component that is used both in a dense place and in an open one takes
  `size?: 'small' | 'medium' | 'large'`, and `medium` is the default. A control is `--λ-size-small`,
  `--λ-size-target` or `--λ-size-large` high, with caption, small or body text, so what is in one row
  lines up. The root has `data-size`, which sets private variables. What grows with the text around it,
  such as Spinner, Kbd or Link, has no size.
- **Nothing floats over nothing.** A bar has a surface only while content moves behind it. At the start
  of the page it is part of the page, and in line with the content. See `Header.module.css`.
- **Nested corners.** Inner radius is the outer radius minus the padding: 18px with 6px padding holds
  12px controls.
- **A fill inside a fill has a gap.** The hover of a control never passes the fill that it is in, or touches its
  edge. Make the control look smaller, and keep its target with an `::after`. See the buttons of `Table.module.css`.
- **One highlight that moves.** A group of choices has a single thumb that slides to the current one.
  The rows of a table share one hover fill in the same way, anchored to the row in CSS. See
  `Table.module.css`.
  A Header has a second, fainter one, which follows the scroll over the links with a `section`.
- **A hover that slides.** In a Header, a Sidebar, Tabs and a SegmentedControl one fill, fainter than that of the current one,
  slides from one to the next and fades over the current one: see `HoverFill.module.css`.
- **A chart has one ink.** What it is about is ink, and what that is compared with is soft, and dashed in
  a line. That tells two series apart and no more, so a third one needs a chart of its own.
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
- **A long word breaks, and never pushes.** Text in a flex or grid parent needs `min-width: 0` on every
  box down to it. Add `overflow-wrap: anywhere` where the text also sets the width. A row of labels has an
  ellipsis instead.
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

## The frame of an app

An app has one Sidebar for everything, and no bar above it: the `brand`, the search below it, the
links, and the account in the `footer`. It is on the page itself, with no surface, so only the current link has a fill. `/examples/dashboard/`
is the model. A site keeps its links in a Header.

- **Pages inside pages** go in the `pages` of a NavigationLink. Only the way to the current page is open, so the
  menu is short at any depth, and the deeper links are soft. Each part has a page of its own.
- **One thing a row.** The brand has its row to itself. What is for the whole app is a SidebarButton in `actions`, and
  what is for the person is in the `footer`.
- **The menu and the page share their lines.** The brand is level with the title, the search with the description, and
  the first link with the content. So a page is a Section with `titleSize="heading"`, a `description` and
  `gap="huge"`, and starts 56px from the top.
- **Icons are for the first level**, on all of it or on none.
- **What belongs to one app**, such as a choice of project, is a Button and a Menu above the links, made by that app.
- **Only what the page moves behind is glass.** On a phone that is the bar with the brand. The links open from it as a
  float.
- Every page has an address. Add a CommandPalette once there are pages inside pages.

## Held controls

A control changes shape while it is held, and finishes the change when it is let go: the thumb of a
switch stretches towards where it will go, and a button shrinks a little. Do it in CSS with `:active` and `--λ-motion-glide`. Leaving
with the pointer undoes it, and reduced motion leaves it out. `Choice.module.css` has the pattern.

A button answers within 100ms (`--λ-motion-press`) and comes back slower. Never undo a scale with
`:not(:hover)` on the element that shrinks: it moves away from a pointer at its edge and flickers.

## Things that come and go

- **From where it belongs.** A popover or tooltip grows out of its control (`src/growFromAnchor.ts`),
  and a tab panel or a month comes in from the side it is on.
- **Leaving is faster than coming**, and what leaves keeps its content until it is gone. Neither starts
  slowly: `ease-in` makes a press feel late, also on the way out.
- **Nothing grows from nothing.** It fades in from about half its size, or more.
- **A change can be interrupted.** What turns around does so from where it is.
- **What appears makes its own room** when there is something below it, such as the error of a field.
- **Loading shows at once.** The spinner or the dimming starts with the press, with no
  `transition-delay`.
- **What waits comes in softly and leaves softly**, such as the label of a busy button.
- **Everything of one kind moves alike.** Chevrons turn with `--λ-motion-glide`, and every layer
  over the page has the same veil and blur. Only Lightbox covers the page, because nothing should
  compete with a picture.

## Accessibility

- Targets are at least 44px high. A control with `size="small"` is 32px high. A Button and a
  SegmentedControl keep the area to press at 44px with a pseudo-element, and the others grow to 44px
  under `@media (pointer: coarse)`.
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

- [ ] Passed every gate of the `design-validation` skill.
- [ ] Checked in light, dark, reduced motion and forced colors.
- [ ] Checked at 320px wide and with 200% text.
- [ ] No raw color, duration or easing outside the tokens file.
