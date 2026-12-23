import { describe, it, vi, type TestContext } from 'vitest'
import { act } from 'react'
import { MotionGlobalConfig } from 'motion/react'
import { toast } from 'design:components/toast'
import { Toaster } from 'design:components/Toaster'
import { mount } from 'design:test-helpers'

/**
 * Stands in for the popover that happy-dom does not have, turns
 * the animations off, and empties the store that every Toaster shares.
 */
function setup({ onTestFinished }: Pick<TestContext, 'onTestFinished'>) {
  HTMLElement.prototype.showPopover = vi.fn<() => void>()
  MotionGlobalConfig.skipAnimations = true

  onTestFinished(function () {
    act(() => toast.dismiss())
    Reflect.deleteProperty(HTMLElement.prototype, 'showPopover')
    MotionGlobalConfig.skipAnimations = false
  })
}

describe('Toaster', function () {
  it('says each toast once in its region, with two of them mounted', function ({
    expect,
    onTestFinished,
  }) {
    setup({ onTestFinished })

    const container = mount(
      <>
        <Toaster />
        <Toaster />
      </>,
      { onTestFinished }
    )

    act(function () {
      toast('Link copied')
    })

    expect(container.querySelectorAll('li')).toHaveLength(1)
    expect(container.querySelector('[role="status"]')?.textContent).toBe('Link copied')

    act(function () {
      toast('Not saved', { status: 'error' })
    })

    expect(container.querySelector('[role="status"]')?.textContent).toBe('')
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('Not saved')
  })

  it('reaches a toast with F8, dismisses it with Escape and gives the focus back', function ({
    expect,
    onTestFinished,
  }) {
    setup({ onTestFinished })

    const container = mount(
      <>
        <button type="button">Save</button>
        <Toaster />
      </>,
      { onTestFinished }
    )

    const button = container.querySelector('button')

    function press(key: string) {
      act(function () {
        document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      })
    }

    act(function () {
      toast('Not saved', { status: 'error' })
      button?.focus()
    })

    press('F8')
    expect(document.activeElement?.textContent).toContain('Not saved')

    press('Escape')
    expect(document.activeElement).toBe(button)
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('')
  })
})
