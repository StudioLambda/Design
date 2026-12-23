import { describe, it, type TestContext } from 'vitest'
import { act } from 'react'
import { Button } from 'design:components/Button'
import { Dialog } from 'design:components/Dialog'
import { mount } from 'design:test-helpers'

/**
 * Renders a dialog with a button that opens it. happy-dom runs no
 * commands, as an older browser.
 */
function setup(
  id: string,
  { onTestFinished }: Pick<TestContext, 'onTestFinished'>,
  onCancel?: () => void
) {
  const container = mount(
    <>
      <Button command="show-modal" commandFor={id}>
        Open
      </Button>
      <Dialog
        id={id}
        title="Terms"
        onCancel={function (event) {
          onCancel?.()

          if (onCancel !== undefined) {
            event.preventDefault()
          }
        }}
      />
    </>,
    { onTestFinished }
  )

  const [open, close] = container.querySelectorAll('button')

  act(() => open?.click())

  return { dialog: container.querySelector('dialog'), close }
}

describe('Dialog without invoker commands', function () {
  it('opens and closes with its buttons', function ({ expect, onTestFinished }) {
    const { dialog, close } = setup('opens', { onTestFinished })

    expect(dialog?.open).toBe(true)

    act(() => close?.click())
    expect(dialog?.open).toBe(false)
  })

  it('stays open when cancel is prevented', function ({ expect, onTestFinished }) {
    let cancels = 0
    const { dialog, close } = setup('stays', { onTestFinished }, () => (cancels += 1))

    act(() => close?.click())

    expect(cancels).toBe(1)
    expect(dialog?.open).toBe(true)
  })
})
