import { describe, it, vi } from 'vitest'
import { act, Component, type ReactNode } from 'react'
import { ActionButton } from 'design:components/ActionButton'
import { mount } from 'design:test-helpers'

class ErrorBoundary extends Component<{ readonly children: ReactNode }> {
  state = { message: '' }

  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }

  render() {
    return this.state.message || this.props.children
  }
}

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

  it('lets a rejected action reach the nearest error boundary', async function ({
    expect,
    onTestFinished,
  }) {
    // React reports every error that a boundary catches.
    const consoleError = vi.spyOn(console, 'error').mockImplementation(function () {})

    onTestFinished(function () {
      consoleError.mockRestore()
    })

    async function action() {
      throw new Error('Not saved')
    }

    const container = mount(
      <ErrorBoundary>
        <ActionButton action={action}>Save</ActionButton>
      </ErrorBoundary>,
      { onTestFinished }
    )

    await act(async function () {
      container.querySelector('button')?.click()
    })

    expect(container.textContent).toBe('Not saved')
    expect(consoleError).toHaveBeenCalledOnce()
  })

  it('does not run the action or submit when the caller sets aria-disabled', function ({
    expect,
    onTestFinished,
  }) {
    const action = vi.fn<() => Promise<void>>()
    const onSubmit = vi.fn<() => void>()

    const container = mount(
      <form onSubmit={onSubmit}>
        <ActionButton type="submit" aria-disabled="true" action={action}>
          Save
        </ActionButton>
      </form>,
      { onTestFinished }
    )

    const button = container.querySelector('button')

    act(function () {
      button?.click()
    })

    expect(action).not.toHaveBeenCalled()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(button?.getAttribute('aria-disabled')).toBe('true')
  })
})
