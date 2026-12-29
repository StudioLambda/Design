import { describe, it, vi, type TestContext } from 'vitest'
import { act } from 'react'
import { NumberField } from 'design:components/NumberField'
import { mount, type } from 'design:test-helpers'

// Those of happy-dom go through the setter of React, which then sees no
// change. In a browser they do not.
for (const name of ['stepUp', 'stepDown'] as const) {
  const step = HTMLInputElement.prototype[name]

  HTMLInputElement.prototype[name] = function () {
    const copy = this.cloneNode() as HTMLInputElement

    copy.value = this.value
    step.call(copy)
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
      this,
      copy.value
    )
  }
}

function getInput(container: HTMLElement) {
  return container.querySelector('input')!
}

function getButton(container: HTMLElement, label: string) {
  return container.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!
}

async function click(button: HTMLButtonElement) {
  await act(async function () {
    button.click()
  })
}

async function point(element: Element, name: string, options: PointerEventInit = {}) {
  await act(async function () {
    element.dispatchEvent(new PointerEvent(name, { bubbles: true, ...options }))
  })
}

function useFakeTimers({ onTestFinished }: Pick<TestContext, 'onTestFinished'>) {
  vi.useFakeTimers()
  onTestFinished(() => void vi.useRealTimers())
}

async function wait(milliseconds: number) {
  await act(async function () {
    vi.advanceTimersByTime(milliseconds)
  })
}

describe('NumberField', function () {
  it('moves by the step and stops at the limits', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(
      <NumberField defaultValue={1} min={0.5} max={1.5} step={0.5} onChange={onChange} />,
      { onTestFinished }
    )

    await click(getButton(container, 'Increase'))

    expect(getInput(container).value).toBe('1.5')
    expect(getButton(container, 'Increase').disabled).toBe(true)

    await click(getButton(container, 'Decrease'))
    await click(getButton(container, 'Decrease'))

    expect(getButton(container, 'Decrease').disabled).toBe(true)
    expect(onChange.mock.calls).toEqual([[1.5], [1], [0.5]])
  })

  it('gives null for an empty input, and 0 for a zero', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(<NumberField defaultValue={4} onChange={onChange} />, {
      onTestFinished,
    })

    await type(getInput(container), '')
    await type(getInput(container), '0')

    expect(onChange.mock.calls).toEqual([[null], [0]])
    expect(getInput(container).value).toBe('0')
  })

  it('repeats while a button is held, and its release adds nothing', async function ({
    expect,
    onTestFinished,
  }) {
    useFakeTimers({ onTestFinished })

    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(<NumberField defaultValue={0} onChange={onChange} />, {
      onTestFinished,
    })
    const button = getButton(container, 'Increase')

    await point(button, 'pointerdown')
    await wait(399)

    expect(getInput(container).value).toBe('0')

    await wait(1)
    await wait(60)
    await wait(60)

    expect(getInput(container).value).toBe('3')

    await point(button, 'pointerup')
    await click(button)
    await wait(1000)

    expect(getInput(container).value).toBe('3')

    await click(button)

    expect(onChange.mock.calls).toEqual([[1], [2], [3], [4]])
  })

  it('counts a short press once', async function ({ expect, onTestFinished }) {
    useFakeTimers({ onTestFinished })

    const container = mount(<NumberField defaultValue={0} />, { onTestFinished })
    const button = getButton(container, 'Increase')

    await point(button, 'pointerdown')
    await wait(100)
    await point(button, 'pointerup')
    await click(button)
    await wait(1000)

    expect(getInput(container).value).toBe('1')
  })

  it('changes while its label is dragged with a mouse', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <label>
        Guests
        <NumberField defaultValue={5} />
      </label>,
      { onTestFinished }
    )
    const label = container.querySelector('label')!

    label.setPointerCapture = function () {}

    await point(label, 'pointermove', { clientX: 90 })

    expect(getInput(container).value).toBe('5')

    await point(label, 'pointerdown', { pointerType: 'mouse', button: 0, clientX: 100 })
    await point(label, 'pointermove', { clientX: 103 })

    expect(getInput(container).value).toBe('5')

    await point(label, 'pointermove', { clientX: 109 })

    expect(getInput(container).value).toBe('7')

    await point(label, 'pointermove', { clientX: 96 })

    expect(getInput(container).value).toBe('4')

    await point(label, 'lostpointercapture')
    await point(label, 'pointermove', { clientX: 200 })

    expect(getInput(container).value).toBe('4')
  })

  it('leaves the number to the caller when controlled', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: number | null) => void>()
    const container = mount(<NumberField value={2} onChange={onChange} />, { onTestFinished })

    await click(getButton(container, 'Increase'))

    expect(onChange.mock.calls).toEqual([[3]])
    expect(getInput(container).value).toBe('2')
  })

  it('goes back to the first number when the form is reset', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <NumberField defaultValue={2} />
      </form>,
      { onTestFinished }
    )

    await click(getButton(container, 'Increase'))

    await act(async function () {
      container.querySelector('form')?.reset()
    })

    expect(getInput(container).value).toBe('2')
  })
})
