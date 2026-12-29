import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { ColorPicker } from 'design:components/ColorPicker'
import { mount, press, type } from 'design:test-helpers'

function getInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input[type="text"]')!
}

function getHue(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input[type="range"]')!
}

function getArea(container: HTMLElement) {
  return container.querySelector('[role="slider"]')!
}

function getSwatch(container: HTMLElement, color: string) {
  return container.querySelector<HTMLButtonElement>(`button[aria-label="${color}"]`)!
}

async function leave(input: HTMLInputElement) {
  await act(async function () {
    input.focus()
    input.blur()
  })
}

describe('ColorPicker', function () {
  it('takes a typed color once it is one, and goes back from what is not', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<ColorPicker defaultValue="#2f6fed" onChange={onChange} />, {
      onTestFinished,
    })
    const input = getInput(container)

    await type(input, 'E5484')

    expect(input.value).toBe('E5484')
    expect(onChange).not.toHaveBeenCalled()

    await type(input, 'E5484D')

    expect(input.value).toBe('E5484D')
    expect(onChange.mock.calls).toEqual([['#e5484d']])

    await leave(input)

    expect(input.value).toBe('#e5484d')

    await type(input, 'red')
    await press(input, 'Enter')

    expect(input.value).toBe('#e5484d')
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('moves over the area with the arrows, further with Shift', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<ColorPicker defaultValue="#ff0000" />, { onTestFinished })
    const area = getArea(container)

    await press(area, 'ArrowLeft', { shiftKey: true })

    expect(area.getAttribute('aria-valuetext')).toBe('90%, 100%')

    await press(area, 'ArrowDown')

    expect(area.getAttribute('aria-valuetext')).toBe('90%, 99%')

    // Stops at the edge.
    await press(area, 'ArrowRight', { shiftKey: true })
    await press(area, 'ArrowRight', { shiftKey: true })
    await press(area, 'ArrowUp', { shiftKey: true })

    expect(getInput(container).value).toBe('#ff0000')
    expect((await press(area, 'Tab')).defaultPrevented).toBe(false)
  })

  it('keeps the hue through a grey and the saturation through black', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<ColorPicker defaultValue="#808080" />, { onTestFinished })
    const area = getArea(container)

    await type(getHue(container), '240')

    expect(getInput(container).value).toBe('#808080')
    expect(getHue(container).value).toBe('240')

    for (let index = 0; index < 10; index += 1) {
      await press(area, 'ArrowRight', { shiftKey: true })
      await press(area, 'ArrowDown', { shiftKey: true })
    }

    expect(getInput(container).value).toBe('#000000')

    for (let index = 0; index < 10; index += 1) {
      await press(area, 'ArrowUp', { shiftKey: true })
    }

    expect(getInput(container).value).toBe('#0000ff')
  })

  it('picks a swatch and says which one is picked', async function ({ expect, onTestFinished }) {
    const container = mount(<ColorPicker swatches={['#2f6fed', '#e5484d']} />, { onTestFinished })

    await act(async function () {
      getSwatch(container, '#e5484d').click()
    })

    expect(getInput(container).value).toBe('#e5484d')
    expect(getSwatch(container, '#e5484d').getAttribute('aria-pressed')).toBe('true')
    expect(getSwatch(container, '#2f6fed').getAttribute('aria-pressed')).toBe('false')
  })

  it('says that a swatch is picked when it is in capitals', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<ColorPicker swatches={['#E5484D']} />, { onTestFinished })

    await act(async function () {
      getSwatch(container, '#E5484D').click()
    })

    expect(getInput(container).value).toBe('#e5484d')
    expect(getSwatch(container, '#E5484D').getAttribute('aria-pressed')).toBe('true')
  })

  it('leaves the color to the caller when controlled', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<ColorPicker value="#ff0000" onChange={onChange} />, {
      onTestFinished,
    })

    await type(getHue(container), '120')

    expect(onChange.mock.calls).toEqual([['#00ff00']])
    expect(getInput(container).value).toBe('#ff0000')
  })

  it('goes back to the first color when the form is reset', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <ColorPicker name="accent" defaultValue="#2f6fed" />
      </form>,
      { onTestFinished }
    )
    const form = container.querySelector('form')!

    await type(getInput(container), '#e5484d')

    expect(new FormData(form).get('accent')).toBe('#e5484d')

    await act(async function () {
      form.reset()
    })

    expect(new FormData(form).get('accent')).toBe('#2f6fed')
  })
})
