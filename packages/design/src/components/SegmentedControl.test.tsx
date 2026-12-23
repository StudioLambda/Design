import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { SegmentedControl, type SegmentedControlProps } from 'design:components/SegmentedControl'
import { mount } from 'design:test-helpers'

const options: SegmentedControlProps['options'] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

function pick(container: HTMLElement, value: string) {
  act(function () {
    container.querySelector<HTMLInputElement>(`input[value="${value}"]`)?.click()
  })
}

function getChecked(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input:checked')?.value
}

describe('SegmentedControl', function () {
  it('starts at the first option and keeps its own choice', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<SegmentedControl options={options} onChange={onChange} />, {
      onTestFinished,
    })

    expect(getChecked(container)).toBe('day')

    pick(container, 'week')

    expect(getChecked(container)).toBe('week')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('week')
  })

  it('stays at the value of the caller', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(
      <SegmentedControl options={options} value="month" onChange={onChange} />,
      { onTestFinished }
    )

    pick(container, 'week')

    expect(getChecked(container)).toBe('month')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('week')
  })

  it('shows the choice at once, ignores others, and goes back if the action does not keep it', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const action = vi.fn<(value: string) => Promise<void>>(() => promise)
    const container = mount(<SegmentedControl options={options} value="day" action={action} />, {
      onTestFinished,
    })
    const fieldset = container.querySelector('fieldset')

    pick(container, 'week')

    expect(getChecked(container)).toBe('week')
    expect(fieldset?.getAttribute('aria-busy')).toBe('true')

    pick(container, 'month')

    expect(getChecked(container)).toBe('week')
    expect(action).toHaveBeenCalledExactlyOnceWith('week')

    await act(async function () {
      resolve()
      await promise
    })

    expect(getChecked(container)).toBe('day')
    expect(fieldset?.getAttribute('aria-busy')).toBe('false')
  })

  it('goes back to the first choice when its form is reset', function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(
      <form>
        <SegmentedControl options={options} defaultValue="week" onChange={onChange} />
      </form>,
      { onTestFinished }
    )

    pick(container, 'month')

    act(function () {
      container.querySelector('form')?.reset()
    })

    expect(getChecked(container)).toBe('week')
    expect(onChange).toHaveBeenLastCalledWith('week')
  })
})
