import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Combobox, type ComboboxOption } from 'design:components/Combobox'
import { Field } from 'design:components/Field'
import { mount } from 'design:test-helpers'

// happy-dom has no popovers. What they do is checked in a real browser.
HTMLElement.prototype.showPopover = function () {}
HTMLElement.prototype.hidePopover = function () {}

const cities: readonly ComboboxOption[] = [
  { value: 'bcn', label: 'Barcelona' },
  { value: 'gir', label: 'Girona' },
  { value: 'mat', label: 'Mataró' },
]

function getInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('[role="combobox"]')!
}

function getLabels(container: HTMLElement) {
  return [...container.querySelectorAll('[role="option"]')].map((option) => option.textContent)
}

function getActiveLabel(container: HTMLElement) {
  const id = getInput(container).getAttribute('aria-activedescendant')

  return id === null ? null : document.getElementById(id)?.textContent
}

async function type(container: HTMLElement, text: string) {
  const input = getInput(container)

  await act(async function () {
    // Past the setter of React, so that it sees a change.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

async function press(container: HTMLElement, key: string) {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })

  await act(async function () {
    getInput(container).dispatchEvent(event)
  })

  return event
}

async function blur(container: HTMLElement) {
  await act(async function () {
    getInput(container).focus()
    getInput(container).blur()
  })
}

function getFormValue(container: HTMLElement) {
  return new FormData(container.querySelector('form')!).getAll('city')
}

describe('Combobox', function () {
  it('chooses with the keyboard and sends the value', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(
      <form>
        <Field label="City" name="city">
          <Combobox options={cities} onChange={onChange} />
        </Field>
      </form>,
      { onTestFinished }
    )

    await press(container, 'ArrowDown')

    expect(getInput(container).getAttribute('aria-expanded')).toBe('true')
    expect(getActiveLabel(container)).toBe('Barcelona')

    await press(container, 'ArrowUp')

    expect(getActiveLabel(container)).toBe('Mataró')

    const enter = await press(container, 'Enter')

    expect(enter.defaultPrevented).toBe(true)
    expect(getInput(container).value).toBe('Mataró')
    expect(getInput(container).getAttribute('aria-expanded')).toBe('false')
    expect(getFormValue(container)).toEqual(['mat'])
    expect(onChange.mock.calls).toEqual([['mat']])
  })

  it('filters without accents and says how many there are', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Combobox options={cities} />, { onTestFinished })
    const status = container.querySelector('[role="status"]')

    await type(container, 'mataro')

    expect(getLabels(container)).toEqual(['Mataró'])
    expect(status?.textContent).toBe('Results: 1')

    await type(container, 'x')

    expect(getLabels(container)).toEqual([])
    expect(status?.textContent).toBe('No results')
  })

  it('closes with Escape, then clears, then leaves the key alone', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <Combobox name="city" options={cities} defaultValue="gir" />
      </form>,
      { onTestFinished }
    )

    await press(container, 'ArrowDown')

    expect(getActiveLabel(container)).toBe('Girona')

    await press(container, 'Escape')

    expect(getInput(container).value).toBe('Girona')

    await press(container, 'Escape')

    expect(getInput(container).value).toBe('')
    expect(getFormValue(container)).toEqual([''])
    expect((await press(container, 'Escape')).defaultPrevented).toBe(false)
  })

  it('never leaves text that is not the value', async function ({ expect, onTestFinished }) {
    const container = mount(
      <form>
        <Combobox name="city" options={cities} defaultValue="gir" />
      </form>,
      { onTestFinished }
    )

    await type(container, 'Barc')
    await blur(container)

    expect(getInput(container).value).toBe('Girona')

    await type(container, 'barcelona')
    await blur(container)

    expect(getInput(container).value).toBe('Barcelona')
    expect(getFormValue(container)).toEqual(['bcn'])
  })

  it('leaves the value to the caller when controlled', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: string) => void>()
    const container = mount(<Combobox options={cities} value="gir" onChange={onChange} />, {
      onTestFinished,
    })

    await type(container, 'bar')
    await press(container, 'Enter')

    expect(onChange.mock.calls).toEqual([['bcn']])
    expect(getInput(container).value).toBe('Girona')
  })

  it('goes back to the first value when the form is reset, unless that is cancelled', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <form>
        <Combobox name="city" options={cities} defaultValue="gir" />
      </form>,
      { onTestFinished }
    )

    await type(container, 'bar')
    await press(container, 'Enter')

    expect(getFormValue(container)).toEqual(['bcn'])

    const form = container.querySelector('form')

    form?.addEventListener('reset', (event) => event.preventDefault(), { once: true })

    await act(async function () {
      form?.reset()
    })

    expect(getFormValue(container)).toEqual(['bcn'])

    await act(async function () {
      form?.reset()
    })

    expect(getInput(container).value).toBe('Girona')
    expect(getFormValue(container)).toEqual(['gir'])
  })

  it('keeps the old list during a search and ignores a late answer', async function ({
    expect,
    onTestFinished,
  }) {
    const searches: Record<string, PromiseWithResolvers<readonly ComboboxOption[]>> = {
      b: Promise.withResolvers(),
      gi: Promise.withResolvers(),
    }

    const container = mount(
      <Combobox options={cities} searchAction={(query) => searches[query]!.promise} />,
      { onTestFinished }
    )

    await type(container, 'b')
    await type(container, 'gi')

    expect(getInput(container).value).toBe('gi')
    expect(getLabels(container)).toHaveLength(3)

    // The list is out of date, so Enter must not choose from it.
    await press(container, 'Enter')

    expect(getInput(container).value).toBe('gi')

    await act(async function () {
      searches.gi?.resolve([{ value: 'gir', label: 'Girona' }])
    })

    expect(getLabels(container)).toEqual(['Girona'])

    await act(async function () {
      searches.b?.resolve([{ value: 'bcn', label: 'Barcelona' }])
    })

    expect(getLabels(container)).toEqual(['Girona'])

    await press(container, 'Enter')

    expect(getInput(container).value).toBe('Girona')
  })
})
