import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Field } from 'design:components/Field'
import { Slider } from 'design:components/Slider'
import { mount, type } from 'design:test-helpers'

function getThumbs(container: HTMLElement) {
  return [...container.querySelectorAll('input')] as [HTMLInputElement, HTMLInputElement]
}

function getValues(container: HTMLElement) {
  return getThumbs(container).map((thumb) => thumb.value)
}

/**
 * Presses the track, which is 200px wide here, at a distance from its left.
 */
async function pressTrack(container: HTMLElement, clientX: number) {
  const track = getThumbs(container)[0].parentElement!

  track.getBoundingClientRect = () => new DOMRect(0, 0, 200, 20)

  await act(async function () {
    track.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX, bubbles: true }))
  })
}

describe('Slider', function () {
  it('gives a number, and says it in the format', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: number) => void>()
    const container = mount(
      <Slider
        aria-label="Budget"
        defaultValue={40}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        onChange={onChange}
      />,
      { onTestFinished }
    )
    const [thumb] = getThumbs(container)

    await type(thumb, '60')

    expect(onChange.mock.calls).toEqual([[60]])
    expect(thumb.getAttribute('aria-valuetext')).toBe('€60')
    expect(container.querySelector('output')?.textContent).toBe('€60')
  })

  it('never lets one thumb of a range pass the other', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: readonly [number, number]) => void>()
    const container = mount(<Slider defaultValue={[20, 80]} onChange={onChange} />, {
      onTestFinished,
    })
    const [start, end] = getThumbs(container)

    await type(start, '90')

    expect(getValues(container)).toEqual(['80', '80'])

    await type(start, '30')
    await type(end, '10')

    expect(getValues(container)).toEqual(['30', '30'])
    expect(onChange.mock.calls).toEqual([[[80, 80]], [[30, 80]], [[30, 30]]])
  })

  it('moves the nearest thumb to a press on the track, on a step', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Slider defaultValue={[20, 80]} step={10} />, { onTestFinished })

    await pressTrack(container, 66)

    expect(getValues(container)).toEqual(['30', '80'])

    await pressTrack(container, 140)

    expect(getValues(container)).toEqual(['30', '70'])

    await pressTrack(container, 500)

    expect(getValues(container)).toEqual(['30', '100'])
  })

  it('can part two thumbs that are together, to either side', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Slider defaultValue={[50, 50]} />, { onTestFinished })

    await pressTrack(container, 60)

    expect(getValues(container)).toEqual(['30', '50'])

    await type(getThumbs(container)[0], '50')
    await pressTrack(container, 140)

    expect(getValues(container)).toEqual(['50', '70'])
  })

  it('ignores the track when it is disabled', async function ({ expect, onTestFinished }) {
    const container = mount(<Slider defaultValue={[20, 80]} disabled />, { onTestFinished })

    await pressTrack(container, 60)

    expect(getValues(container)).toEqual(['20', '80'])
  })

  it('names the range after its field, and each thumb after its end', function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <Field label="Price" name="price">
        <Slider defaultValue={[20, 80]} endLabel="Up to" />
      </Field>,
      { onTestFinished }
    )
    const labelId = container.querySelector('[role="group"]')?.getAttribute('aria-labelledby')

    expect(document.getElementById(labelId ?? '')?.textContent).toContain('Price')
    expect(getThumbs(container).map((thumb) => thumb.getAttribute('aria-label'))).toEqual([
      'From',
      'Up to',
    ])
  })

  it('sends both ends, and goes back to them when the form is reset', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <Slider name="price" defaultValue={[20, 80]} />
      </form>,
      { onTestFinished }
    )
    const form = container.querySelector('form')!

    await type(getThumbs(container)[0], '40')

    expect(new FormData(form).getAll('price')).toEqual(['40', '80'])

    await act(async function () {
      form.reset()
    })

    expect(new FormData(form).getAll('price')).toEqual(['20', '80'])
  })
})
