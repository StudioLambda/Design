# React 19 for this library

Researched on 2026-12-23 against React 19.3.1, from the
[changelog](https://github.com/facebook/react/blob/main/CHANGELOG.md) and react.dev. Items marked
_tested_ were also run with Vite 8.4 and `@vitejs/plugin-rsc` 0.5. On a React upgrade, read the
changelog from 19.3.1 onwards and update this file and the skill.

## By release

| Release         | Added                                                                                                                                                                           | What we do with it                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 19.0 (Dec 2024) | Actions, `useActionState`, `useOptimistic`, `useFormStatus`, `use`, `ref` as a prop, ref cleanup functions, `<Context>` as provider, stylesheet precedence, stable RSC features | Action props, `use(Context)`. `forwardRef` and `Context.Provider` have no place here            |
| 19.1 (Mar 2025) | Owner stacks, better Suspense scheduling and hydration                                                                                                                          | Nothing to do                                                                                   |
| 19.2 (Oct 2025) | `<Activity>`, `useEffectEvent`, `cacheSignal`, batched Suspense reveals, `useId` values valid in CSS names                                                                      | `<Activity>` for hidden panels, `useEffectEvent` in effects, `useId` in `anchor-name`           |
| 19.3 (Sep 2026) | `<ViewTransition>`, `addTransitionType`, Fragment refs, `browser()`, `onBrowserBailout`, independent transitions, a warning for conditional `use()` that unblocks a component   | The peer range starts here, because `browser` and `ViewTransition` do not exist in earlier ones |

React's docs state that the APIs under RSC bundlers do not follow semver and may break between 19.x
minors. That affects the docs site, not the published package, which contains only directives.

## What each environment exports

_Tested_ with `node --conditions=react-server`:

| API                                                                  | Server component | Client component |
| -------------------------------------------------------------------- | ---------------- | ---------------- |
| `use`, `useId`, `Suspense`, `Activity`, `ViewTransition`, `Fragment` | Yes              | Yes              |
| `useState`, `useEffect`, `useTransition`, `createContext`            | No               | Yes              |
| `browser` from `react-dom`                                           | No               | Yes              |
| React Compiler output (`react/compiler-runtime`)                     | No               | Yes              |

The compiler runtime loads in both, but in a server component the first call throws `Cannot read
properties of undefined (reading 'H')`. The library build therefore compiles only files that start
with `'use client'`.

## `browser()`

[Documentation](https://react.dev/reference/react-dom/browser). _Tested_:

- Inside Suspense, the HTML holds the fallback, `onBrowserBailout` receives an error whose `cause` is
  the reason, and `onError` stays silent.
- Outside Suspense, `renderToReadableStream` rejects.
- `reason` is a string or a function. A function runs only on the server, so it can build an `Error`.
- `browser()` alone does nothing. It has to be passed to `use`, never thrown.
- Like other `use` calls, it may be conditional or follow an early return.

## `<ViewTransition>`

[Documentation](https://react.dev/reference/react/ViewTransition).

- Triggers are `enter`, `exit`, `update` and `share`. Each takes `auto`, `none`, a class, or an object
  keyed by transition type.
- `addTransitionType('forward')` inside `startTransition` picks a class by cause, such as direction.
- `enter` and `exit` need the `<ViewTransition>` to be the first thing inserted or removed, above any
  DOM node of its own.
- `flushSync` during the sequence skips the animation.
- Updates that arrive during an animation are batched into the next one.

## Fragment refs

[Documentation](https://react.dev/reference/react/Fragment). `<Fragment ref={reference}>` gives a
`FragmentInstance` with `addEventListener`, `observeUsing`, `focus`, `focusLast`, `getClientRects` and
`scrollIntoView`. It reaches first-level DOM children, and the focus methods search all descendants.
