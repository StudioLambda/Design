import { describe, it, vi } from 'vitest'
import { act, useState } from 'react'
import { ErrorBoundary } from 'design:components/ErrorBoundary'
import { RetryButton } from 'design:components/RetryButton'
import { mount } from 'design:test-helpers'

describe('ErrorBoundary', function () {
  it('announces and reports each failure, keeps focus, and recovers on retry', async function ({
    expect,
    onTestFinished,
  }) {
    // React reports every error that a boundary catches.
    const consoleError = vi.spyOn(console, 'error').mockImplementation(function () {})

    onTestFinished(function () {
      consoleError.mockRestore()
    })

    const onCatch = vi.fn<(error: unknown) => void>()
    const error = new Error('Not loaded')
    let isBroken = false

    function Content() {
      const [, setAttempt] = useState(0)

      if (isBroken) {
        throw error
      }

      return <button onClick={() => setAttempt((attempt) => attempt + 1)}>Load</button>
    }

    const container = mount(
      <ErrorBoundary fallback={<RetryButton>Try again</RetryButton>} onCatch={onCatch}>
        <Content />
      </ErrorBoundary>,
      { onTestFinished }
    )

    const root = container.firstElementChild

    async function pressFocused() {
      const button = container.querySelector('button')

      button?.focus()

      await act(async function () {
        button?.click()
      })
    }

    isBroken = true
    await pressFocused()

    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Try again')
    expect(document.activeElement).toBe(root)

    await pressFocused()

    expect(container.querySelector('[role="alert"]')).not.toBeNull()
    expect(container.querySelector('button')?.getAttribute('aria-busy')).toBe('false')
    expect(document.activeElement).toBe(root)
    expect(onCatch.mock.calls.map(([caught]) => caught)).toEqual([error, error])

    isBroken = false
    await pressFocused()

    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(container.textContent).toBe('Load')
    expect(document.activeElement).toBe(root)
  })

  it('waits for the action of the retry before it renders the content again', async function ({
    expect,
    onTestFinished,
  }) {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(function () {})

    onTestFinished(function () {
      consoleError.mockRestore()
    })

    const { promise, resolve } = Promise.withResolvers<void>()
    let isBroken = true

    async function repair() {
      await promise
      isBroken = false
    }

    function Content() {
      if (isBroken) {
        throw new Error('Not loaded')
      }

      return 'Loaded'
    }

    const container = mount(
      <ErrorBoundary fallback={<RetryButton action={repair}>Try again</RetryButton>}>
        <Content />
      </ErrorBoundary>,
      { onTestFinished }
    )

    const button = container.querySelector('button')

    act(function () {
      button?.click()
    })

    expect(button?.isConnected).toBe(true)
    expect(button?.getAttribute('aria-busy')).toBe('true')

    await act(async function () {
      resolve()
      await promise
    })

    expect(container.textContent).toBe('Loaded')
  })

  it('leaves focus alone when it is elsewhere', async function ({ expect, onTestFinished }) {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(function () {})

    onTestFinished(function () {
      consoleError.mockRestore()
    })

    let isBroken = true

    function Content() {
      if (isBroken) {
        throw new Error('Not loaded')
      }

      return 'Loaded'
    }

    const container = mount(
      <>
        <input />
        <ErrorBoundary fallback={<RetryButton>Try again</RetryButton>}>
          <Content />
        </ErrorBoundary>
      </>,
      { onTestFinished }
    )

    const input = container.querySelector('input')

    input?.focus()
    isBroken = false

    await act(async function () {
      container.querySelector('button')?.click()
    })

    expect(container.textContent).toBe('Loaded')
    expect(document.activeElement).toBe(input)
  })
})
