---
name: react-components
description: How components here work with React Server Components, Suspense, transitions, use(browser()) and view transitions. Use when creating or changing a component or hook, adding 'use client', designing props, or handling pending, async or browser-only state.
---

# React components

Target React 19.3. For what each release added and the details behind these rules, read
[references/react-19.md](references/react-19.md).

## 1. Pick the environment

Start every component as a **shared component**: no directive, so it renders in the server graph and
ships no JavaScript. Work down this list and stop at the first that does the job:

1. HTML and CSS: `<details name>`, `popover`, `command` and `commandfor`, `:has()`, `:user-valid`.
2. A shared component. It can use `use`, `useId`, `<Suspense>`, `<Activity>` and `<ViewTransition>`.
3. A shared component with a small client component inside for the interactive part.
4. A client component.

`'use client'` goes on the first line of each file that uses state, effects, event handlers, context
or `browser()`. Put it on that file, never on `src/index.ts`.

**A missing directive still builds.** It fails only when a server component renders it
(`useTransition is not a function`), so give every new component a page in
`packages/docs`, which renders it from a server component.

## 2. Compose before you add

One component for each thing. What differs is a prop, its children, or what is put around it: a
drawer is a `Dialog` with a `side`, and a confirmation is a `Dialog` with a danger `Button` in it. A
separate name is right only when the element, the semantics and the use all differ, as with `Menu` and
`Popover`. When one component would take props that mean nothing together, keep two and share their
parts. Parts that belong together share context, as those of `Table` do, and an app takes only the
ones it needs.

## 3. Design props that cross the boundary

A server component must be able to use every public component, so props have to be serializable.

- Give each behaviour a plain, typed prop that says what it does: `<Button retry>`. A native attribute
  such as `command` keeps the values the platform gives it.
- Accept `ReactNode` slots (`icon`, `children`) in place of render props.
- `className` is a string. Expose state as `data-*` and `aria-*` attributes for CSS to read.
- Export compound parts by name: `Tabs`, `TabsList`, `TabsPanel`. `Tabs.List` throws on the server,
  because a client reference cannot be dotted into.
- Share state between parts with context. `cloneElement` and `Children.map` break when a child is a
  lazy or client reference.
- Event handlers stay available for client callers, but no feature may depend on one alone. Offer an
  action prop, which also accepts a Server Function.
- `ref` is an ordinary prop, included in `ComponentProps`. Spread `...props` onto the root element.
- Read context with `use(Context)` and provide it with `<Context value={value}>`.

## 4. Support both controlled and uncontrolled state

Form-like components work uncontrolled with `defaultValue`, and submit with a plain `<form>` through
native inputs and `name`. They also accept `value` with a change handler.

## 5. Run async work in transitions

- A callback that runs inside a transition is named `action`, or ends in `Action`. It returns a promise,
  `() => Promise<void>`, so that the component knows when the work ends.
- **One action at a time.** Until the promise settles, the control ignores every press and change, so
  nothing runs twice. A list of actions blocks the one that runs, and leaves the others.
- The component owns the `useTransition`, and shows it through `aria-busy` and a
  `Spinner` in what was pressed, at once and with no change of size. Dimming alone is not enough.
- Keep the control focusable while busy: `aria-disabled` plus an early return, since `disabled` drops
  focus.
- A control that holds a value takes an `action` too, through `useSavedValue`, which shows the new
  value at once. Never add a second component for it.
- Inside a form, a Button with `type="submit"` reads `useFormStatus`.
- React resets a form after its action, and ignores its own event handlers while it does. `Form` listens
  to the native `reset` event for that reason.
- Let a rejection reach the caller's error boundary.
- After an `await`, wrap further state updates in `startTransition` again.
- Transitions render independently since 19.3. Updates that must land together go in one transition.

See `src/components/BusyButton.tsx` for the whole pattern, including a caller's own `aria-disabled` and
a spinner that covers the label without moving anything.

## 6. Suspend well

- Accept promises where data may be late, and read them with `use(promise)`. The promise comes from
  the caller: one created during a client render is new each time and never settles.
- A skeleton has the same size as what replaces it, so nothing moves.
- Leave the boundary to the caller, unless the component itself causes the suspension.
- Keep hidden state with `<Activity mode="hidden">`, as in tab panels. Its effects are cleaned up
  while hidden, so every effect must undo what it did, such as closing a dialog it opened.

## 7. Defer to the browser with `use(browser())`

`browser` comes from `react-dom`. During a server render, `use(browser(reason))` leaves the nearest
Suspense fallback in the HTML. In the browser it returns `undefined` and rendering continues. It
replaces `typeof window` checks and mounted flags set in an effect.

Ask in this order:

1. Can CSS answer it? `light-dark()`, media queries and container queries need no JavaScript.
2. Is there a truthful server value? Use `useSyncExternalStore` with a server snapshot.
3. Otherwise, use `use(browser(reason))`.

Rules:

- Only a client component can call it. The `react-server` build of `react-dom` has no `browser`.
- **Own the boundary.** Outside Suspense it fails the whole server render, so the exported component
  wraps the part that calls it, and takes a `fallback`.
- **Call it conditionally**, only when the caller did not supply the value. Callers who know the
  answer then get full server HTML.
- Always pass a reason. It becomes the `cause` in the server's `onBrowserBailout`.
- Wrap only the smallest part that needs the browser.

`src/components/LocalTime.tsx` follows every one of these.

## 8. Animate changes

CSS transitions with `@starting-style` cover hover, press, open and close. Use `<ViewTransition>` when
React adds, removes or moves elements.

- It animates only updates made in a transition, by `useDeferredValue`, or by a Suspense reveal.
- React calls `document.startViewTransition` itself. Calling it as well interrupts the animation.
- Set `default="none"` and name the triggers you want, so an unrelated update does not cross-fade.
- Pass `name` only for shared elements, and build it from an id the caller gives, since both ends must
  match. Two mounted elements with one name is an error.
- Pass classes from the CSS Module: `enter={styles.rise}`, styled with
  `::view-transition-new(.rise)`.
- React does not honour reduced motion. The stylesheet does: `base.css` for `auto`, and otherwise see the
  `css-styling` skill.

`usePresence` keeps something rendered until its fade out has ended.

When the start or the end has to be measured, use `element.animate` in a layout effect, with
`glideTiming` or `toGlide` from `design:springs`. `Highlight.tsx` and `usePanelMotion.ts` have the
pattern. Such an animation starts from where the element is when it is interrupted, and checks for
reduced motion itself.

`motion/react` adds over 60 KB to a page, so use it only for a drag, or for a list whose items make
room as others come and go: Toaster, TagInput and FileUpload. Nothing that a page usually has, such as
the header, may import it.

- Take the spring from `design:springs`.
- Wrap it in `<MotionConfig reducedMotion="user">`, which keeps fades and stops movement.

## Effects

Effects synchronize with something outside React. Derive values during render, and respond to events
in handlers. Read the latest props inside an effect through `useEffectEvent`, and leave that function
out of the dependency list. To listen to or observe children without a wrapper element, put a `ref`
on `<Fragment>`.

## Done when

- [ ] It renders from a server component in the docs site, with no hydration warning.
- [ ] Its server HTML is useful before JavaScript loads, or shows a fallback of the same size.
- [ ] Keyboard, focus and screen reader behaviour were checked in a real browser. happy-dom cannot
      show them.
- [ ] It is exported from `src/index.ts` with its props type.
