---
name: code-style
description: House style for TypeScript in this repository, matching StudioLambda's query and router. Use when writing, editing or reviewing any .ts or .tsx file, including its JSDoc, names, imports and exports.
---

# Code style

The reference is [StudioLambda/Query](https://github.com/StudioLambda/Query) and
[StudioLambda/router](https://github.com/StudioLambda/router). A file from here should look at home
in either. When this skill leaves a question open, find how they do it and do the same.

oxfmt and oxlint own formatting. This skill covers what they cannot check.

## Shape

- **Declare functions with `function`**: components, hooks, helpers, and multi-line callbacks,
  including those passed to `useEffect`, `startTransition` and `act`. Arrows are for one-expression
  callbacks: `items.map((item) => item.id)`.
- **Name a handler before using it.** `function onClick() {}` above the `return`, then
  `onClick={onClick}`. JSX holds markup, not logic.
- **Return early** with a braced `if`. Keep the main path unindented.
- **Put blank lines between steps**: after a guard, around a block, before `return`.
- **One component or hook per file**, named after it. A helper used once stays in that file above its
  user. It moves out when a second file needs it.
- **Destructure props in the signature**, with defaults there. Collect the rest in `...props`.
- **Use named exports only.** `src/index.ts` is the single barrel, and it lists each export with its
  types.
- **Throw a plain `Error`** that names the caller and the fix:
  `throw new Error('TabsPanel requires a <Tabs> parent')`.

Write the simplest version that handles the real cases. Add an option, a generic or an abstraction
when a second caller needs it.

## Names

| Thing              | Convention             | Example                   |
| ------------------ | ---------------------- | ------------------------- |
| Component file     | PascalCase             | `ActionButton.tsx`        |
| Its styles, tests  | Same name, same folder | `ActionButton.module.css` |
| Other modules      | camelCase              | `useControlled.ts`        |
| Props              | `*Props` interface     | `ActionButtonProps`       |
| Function types     | `*Function`            | `FormatFunction`          |
| Booleans           | `is`, `has`            | `isPending`               |
| Computed from prop | `resolved*`            | `resolvedValue`           |
| Event handlers     | `on*`                  | `onClick`                 |
| Transition props   | `action` or `*Action`  | `changeAction`            |

Spell words out: `container`, `reference`, `event`.

## Types

- `interface` for object shapes, `type` for unions and function signatures.
- Every property we declare on an interface is `readonly`.
- Import types inline: `import { useState, type ReactNode } from 'react'`.
- Extend the native element with `ComponentProps<'button'>`, which includes `ref`.
- Compare with `=== undefined` or `=== null` when that is what you mean.

## Imports

React and other packages first, then internal modules through the `design:` alias, which maps to
`src/`: `import { Button } from 'design:components/Button'`. A component imports its own stylesheet
relatively: `./Button.module.css`.

## Documentation

Every exported symbol has a JSDoc block, and so does every property of an exported interface.
Internal functions get one unless the name already says everything.

- **Say what the signature cannot**: the default, what happens on failure, who owns cleanup, how it
  behaves on the server, what the caller must provide. Two or three sentences is usual.
- **Add `@param` and `@returns`** to exported functions. Skip `@returns` on components.
- **Give every public symbol and prop an `@example`** that compiles against the current API.
- Use `/** */` above a declaration or block of logic, and `//` for a remark on the next line. An
  inline comment explains why, never what.
- Update the documentation in the same change as the behaviour.

## Example

```tsx
import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Button.module.css'

/**
 * Props for the Button component, extending the native button
 * attributes, including `ref`.
 *
 * @example
 * const props: ButtonProps = { variant: 'solid', children: 'Save' }
 * const view = <Button {...props} />
 */
export interface ButtonProps extends ComponentProps<'button'> {
  /**
   * Visual weight of the button. Use one `solid` button per view, and
   * `bare` for a quiet one with no fill until it is hovered. Defaults
   * to `soft`.
   *
   * @example
   * const view = <Button variant="solid">Save</Button>
   */
  readonly variant?: 'solid' | 'soft' | 'bare'
}

/**
 * Renders a native button. It has no state, so it renders on the
 * server and ships no JavaScript unless a client component uses it.
 *
 * @param props - Native button attributes and the visual variant.
 *
 * @example
 * const view = <Button variant="solid">Save</Button>
 */
export function Button({ variant = 'soft', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={joinClassNames(styles.root, className)}
      data-variant={variant}
      {...props}
    />
  )
}
```

## React Compiler

The compiler memoizes files that start with `'use client'`, so write plain code: no `useMemo`,
`useCallback` or `memo`. It relies on the
[Rules of React](https://react.dev/reference/rules), so treat props, state and hook results as
immutable, and read or write `ref.current` only in effects and handlers.
