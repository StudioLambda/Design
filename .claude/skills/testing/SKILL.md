---
name: testing
description: What to test here and how to keep tests fast, isolated and parallel with Vitest and happy-dom. Use when adding, changing, reviewing or debugging a *.test.ts or *.test.tsx file, or deciding whether a change needs a test.
---

# Testing

## Decide whether to test

Write a test when a break would hurt someone and nobody would notice it on screen:

- State and keyboard logic, controlled and uncontrolled modes.
- Pending, optimistic and failed actions.
- What the server sends, including the `use(browser())` fallback.
- Accessible names, roles and states that code computes.
- A bug that was fixed.

Skip what TypeScript, React or the browser already guarantees: props being forwarded, class names,
markup snapshots, a component rendering at all. Many components need no test file.

**happy-dom has no layout, focus trap, top layer or view transitions.** Its `showModal()` only sets
the `open` attribute. Check those in a real browser, and leave them out of the suite: a passing test
would prove nothing.

## Isolate each test

- **One container per test**, from `mount()`. It cleans up through that test's `onTestFinished`.
- Take `expect` and `onTestFinished` from the test's own context.
- Create mocks, promises and data inside the test. Nothing is shared at module level, and there is no
  `beforeEach`.
- Query inside the container, never through `document`. Portals and `document.activeElement` are the
  exceptions, and such tests stay sequential.
- Wait on a promise you resolve yourself, or on fake timers. Real delays make tests slow and flaky.

`src/test-helpers.ts`:

```ts
import { act, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { type TestContext } from 'vitest'

/**
 * Renders into a container that belongs to one test, and removes both
 * the root and the container when that test finishes.
 */
export function mount(node: ReactNode, { onTestFinished }: Pick<TestContext, 'onTestFinished'>) {
  const container = document.createElement('div')
  const root = createRoot(container)

  document.body.appendChild(container)

  onTestFinished(function () {
    act(function () {
      root.unmount()
    })

    container.remove()
  })

  act(function () {
    root.render(node)
  })

  return container
}
```

## Run in parallel

Files always run in parallel, so split a slow file. Within a file:

- `describe.concurrent` when tests wait on something other than `act`, such as server rendering or
  promises. Tests that never wait gain nothing from it.
- Plain `describe` when any test uses `await act(...)`, fake timers or focus. `act` is global: two that
  overlap log "You seem to have overlapping act() calls" and can flush each other's work.

## Client example

Assert on what a user or a screen reader would notice.

```tsx
import { describe, it } from 'vitest'
import { act } from 'react'
import { ActionButton } from 'design:components/ActionButton'
import { mount } from 'design:test-helpers'

describe('ActionButton', function () {
  it('stays busy and ignores presses until the action settles', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    let calls = 0

    function action() {
      calls += 1

      return promise
    }

    const container = mount(<ActionButton action={action}>Save</ActionButton>, { onTestFinished })
    const button = container.querySelector('button')

    act(function () {
      button?.click()
    })

    act(function () {
      button?.click()
    })

    expect(calls).toBe(1)
    expect(button?.getAttribute('aria-busy')).toBe('true')

    await act(async function () {
      resolve()
      await promise
    })

    expect(button?.getAttribute('aria-busy')).toBe('false')
  })
})
```

## Server example

Name it `*.server.test.tsx`. It runs without a DOM, so touching `window` fails, as it would in
production.

```tsx
// @vitest-environment node
import { describe, it } from 'vitest'
import { renderToReadableStream } from 'react-dom/server'
import { LocalTime } from 'design:components/LocalTime'

describe.concurrent('LocalTime on the server', function () {
  it('renders the time when the locale and the zone are known', async function ({ expect }) {
    const stream = await renderToReadableStream(
      <LocalTime value={0} locale="en-GB" timeZone="UTC" />
    )
    const html = await new Response(stream).text()

    expect(html).toContain('00:00')
  })

  it('leaves the fallback when only the browser knows the zone', async function ({ expect }) {
    const stream = await renderToReadableStream(<LocalTime value={0} fallback="--:--" />)
    const html = await new Response(stream).text()

    expect(html).toContain('--:--')
    expect(html).not.toContain('<time')
  })
})
```

This covers server HTML only. The React Server Components graph is covered by the docs build,
which renders every component from a server component.
