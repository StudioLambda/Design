import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { DatePicker } from 'design:components/DatePicker'
import { mount, press, type } from 'design:test-helpers'

// happy-dom has no popovers. What they do is checked in a real browser.
HTMLElement.prototype.showPopover = function () {}
HTMLElement.prototype.hidePopover = function () {}

function getInputs(container: HTMLElement) {
  return [...container.querySelectorAll('input')] as [HTMLInputElement, HTMLInputElement]
}

function getValues(container: HTMLElement) {
  return getInputs(container).map((input) => input.value)
}

/**
 * Says that the popover opens, as the browser does, which draws the calendar.
 */
async function open(container: HTMLElement) {
  const event = new Event('beforetoggle')

  Object.assign(event, { newState: 'open' })

  await act(async function () {
    container.querySelector('[role="dialog"]')?.dispatchEvent(event)
  })
}

function getDay(container: HTMLElement, label: string) {
  return container.querySelector<HTMLElement>(`td[aria-label*="${label}"]`)!
}

async function choose(container: HTMLElement, label: string) {
  await act(async function () {
    getDay(container, label).click()
  })
}

describe('DatePicker', function () {
  it('chooses a date in the calendar, within the limits', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(
      <DatePicker defaultValue="2026-03-10" min="2026-03-05" locale="en-GB" onChange={onChange} />,
      { onTestFinished }
    )

    await open(container)

    expect(getDay(container, '10 March 2026').getAttribute('aria-selected')).toBe('true')

    await choose(container, ' 4 March 2026')
    await choose(container, '12 March 2026')

    expect(onChange.mock.calls).toEqual([['2026-03-12']])
    expect(getValues(container)).toEqual(['2026-03-12'])
  })

  it('chooses a range in any order, and a press after that starts again', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: readonly [string, string]) => void>()
    const container = mount(
      <DatePicker defaultValue={['2026-03-02', '2026-03-05']} locale="en-GB" onChange={onChange} />,
      { onTestFinished }
    )

    await open(container)
    await choose(container, '20 March 2026')

    expect(getValues(container)).toEqual(['2026-03-20', ''])

    await choose(container, '12 March 2026')

    expect(getValues(container)).toEqual(['2026-03-12', '2026-03-20'])

    await choose(container, '25 March 2026')

    expect(onChange.mock.calls).toEqual([
      [['2026-03-20', '']],
      [['2026-03-12', '2026-03-20']],
      [['2026-03-25', '']],
    ])
  })

  it('chooses with the keyboard', async function ({ expect, onTestFinished }) {
    const container = mount(<DatePicker defaultValue="2026-03-31" locale="en-GB" />, {
      onTestFinished,
    })

    await open(container)
    await press(getDay(container, '31 March 2026'), 'ArrowRight')
    await press(getDay(container, '1 April 2026'), 'Enter')

    expect(getValues(container)).toEqual(['2026-04-01'])
  })

  it('follows a typed range, whose end cannot be before its start', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: readonly [string, string]) => void>()
    const container = mount(
      <DatePicker defaultValue={['', '']} min="2026-01-01" onChange={onChange} />,
      { onTestFinished }
    )
    const [start, end] = getInputs(container)

    expect(end.min).toBe('2026-01-01')

    await type(start, '2026-03-10')
    await type(end, '2026-03-12')

    expect(end.min).toBe('2026-03-10')
    expect(onChange.mock.calls).toEqual([[['2026-03-10', '']], [['2026-03-10', '2026-03-12']]])
  })

  it('takes the keys that open the calendar of the browser', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<DatePicker />, { onTestFinished })
    const [input] = getInputs(container)

    expect((await press(input, ' ')).defaultPrevented).toBe(true)
    expect((await press(input, 'F4')).defaultPrevented).toBe(true)
    expect((await press(input, 'ArrowDown', { altKey: true })).defaultPrevented).toBe(true)

    // It changes the part of the date that has the focus.
    expect((await press(input, 'ArrowDown')).defaultPrevented).toBe(false)
  })

  it('leaves the date to the caller when controlled', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<DatePicker value="2026-03-10" locale="en-GB" onChange={onChange} />, {
      onTestFinished,
    })

    await open(container)
    await choose(container, '12 March 2026')

    expect(onChange.mock.calls).toEqual([['2026-03-12']])
    expect(getValues(container)).toEqual(['2026-03-10'])
  })

  it('sends both dates, and goes back to them when the form is reset', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <DatePicker name="stay" defaultValue={['2026-03-02', '2026-03-05']} />
      </form>,
      { onTestFinished }
    )
    const form = container.querySelector('form')!

    await type(getInputs(container)[1], '2026-03-09')

    expect(new FormData(form).getAll('stay')).toEqual(['2026-03-02', '2026-03-09'])

    await act(async function () {
      form.reset()
    })

    expect(new FormData(form).getAll('stay')).toEqual(['2026-03-02', '2026-03-05'])
  })
})
