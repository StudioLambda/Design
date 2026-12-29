import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { MotionGlobalConfig } from 'motion/react'
import { TagInput, type TagInputProps } from 'design:components/TagInput'
import { mount, press, type } from 'design:test-helpers'

// happy-dom has no animations or popovers. What they do is checked in a real browser.
MotionGlobalConfig.skipAnimations = true
HTMLElement.prototype.showPopover = function () {}
HTMLElement.prototype.hidePopover = function () {}

function Topics(props: TagInputProps) {
  return (
    <form>
      <TagInput name="topics" aria-label="Topics" {...props} />
    </form>
  )
}

function getInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('input[type="text"]')!
}

function getTags(container: HTMLElement) {
  return new FormData(container.querySelector('form')!).getAll('topics')
}

function getActiveLabel(container: HTMLElement) {
  const id = getInput(container).getAttribute('aria-activedescendant')

  return id === null ? null : document.getElementById(id)?.textContent
}

async function paste(input: HTMLInputElement, text: string) {
  const event = new Event('paste', { bubbles: true, cancelable: true })

  Object.assign(event, { clipboardData: { getData: () => text } })

  await act(async function () {
    input.dispatchEvent(event)
  })

  return event
}

describe('TagInput', function () {
  it('adds the text with Enter, and sends the form when there is none', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics />, { onTestFinished })
    const input = getInput(container)

    await type(input, '  design ')

    expect((await press(input, 'Enter')).defaultPrevented).toBe(true)
    expect(getTags(container)).toEqual(['design'])
    expect(input.value).toBe('')
    expect((await press(input, 'Enter')).defaultPrevented).toBe(false)
  })

  it('leaves the keys to the input method while composing', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics defaultValue={['code']} />, { onTestFinished })
    const input = getInput(container)

    await press(input, 'Backspace', { isComposing: true })

    expect(getTags(container)).toEqual(['code'])

    await type(input, 'かな')
    await press(input, 'Enter', { isComposing: true })

    expect(getTags(container)).toEqual(['code'])
    expect(input.value).toBe('かな')
  })

  it('removes the last tag with Backspace, only when the input is empty', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics defaultValue={['design', 'code']} />, { onTestFinished })
    const input = getInput(container)

    await type(input, 'a')
    await press(input, 'Backspace')

    expect(getTags(container)).toEqual(['design', 'code'])

    await type(input, '')
    await press(input, 'Backspace')

    expect(getTags(container)).toEqual(['design'])

    await press(input, 'Backspace')
    await press(input, 'Backspace')

    expect(getTags(container)).toEqual([])
  })

  it('adds each part of a text with commas and of a pasted list', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics />, { onTestFinished })
    const input = getInput(container)

    await type(input, 'design,')

    expect(getTags(container)).toEqual(['design'])
    expect(input.value).toBe('')

    const list = await paste(input, 'code, type\nmotion\t')

    expect(list.defaultPrevented).toBe(true)
    expect(getTags(container)).toEqual(['design', 'code', 'type', 'motion'])

    // A single word is text like any other.
    expect((await paste(input, 'color')).defaultPrevented).toBe(false)
  })

  it('never has the same tag twice, whatever the case and the accents', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: readonly string[]) => void>()
    const container = mount(<Topics defaultValue={['Disseny']} onChange={onChange} />, {
      onTestFinished,
    })

    await type(getInput(container), 'dissény')
    await press(getInput(container), 'Enter')

    expect(getTags(container)).toEqual(['Disseny'])
    expect(getInput(container).value).toBe('')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('adds the text when the input is left', async function ({ expect, onTestFinished }) {
    const container = mount(<Topics />, { onTestFinished })

    await type(getInput(container), 'design')

    await act(async function () {
      getInput(container).focus()
      getInput(container).blur()
    })

    expect(getTags(container)).toEqual(['design'])
  })

  it('offers suggestions after what was typed, and chooses with the arrows', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(
      <Topics suggestions={['design', 'desktop', 'code']} defaultValue={['desktop']} />,
      { onTestFinished }
    )
    const input = getInput(container)

    await type(input, 'des')

    expect(input.getAttribute('aria-expanded')).toBe('true')
    expect(getActiveLabel(container)).toBe('des')
    expect(container.querySelector('[role="status"]')?.textContent).toBe('Suggestions: 1')

    await press(input, 'ArrowDown')

    expect(getActiveLabel(container)).toBe('design')

    await press(input, 'Enter')

    expect(getTags(container)).toEqual(['desktop', 'design'])
    expect(input.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes the suggestions with Escape, then leaves the key alone', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics suggestions={['design']} />, { onTestFinished })
    const input = getInput(container)

    await press(input, 'ArrowDown')

    expect(input.getAttribute('aria-expanded')).toBe('true')
    expect((await press(input, 'Escape')).defaultPrevented).toBe(true)
    expect(input.getAttribute('aria-expanded')).toBe('false')
    expect((await press(input, 'Escape')).defaultPrevented).toBe(false)
  })

  it('changes nothing when it is read-only', async function ({ expect, onTestFinished }) {
    const container = mount(<Topics defaultValue={['design']} readOnly />, { onTestFinished })

    await press(getInput(container), 'Backspace')
    await paste(getInput(container), 'code,type')

    expect(getTags(container)).toEqual(['design'])
    expect(
      container.querySelector<HTMLButtonElement>('[aria-label="Remove design"]')?.disabled
    ).toBe(true)
  })

  it('leaves the tags to the caller when controlled', async function ({ expect, onTestFinished }) {
    const onChange = vi.fn<(value: readonly string[]) => void>()
    const container = mount(<Topics value={['design']} onChange={onChange} />, { onTestFinished })

    await type(getInput(container), 'code')
    await press(getInput(container), 'Enter')

    expect(onChange.mock.calls).toEqual([[['design', 'code']]])
    expect(getTags(container)).toEqual(['design'])
  })

  it('goes back to the first tags when the form is reset', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Topics defaultValue={['design']} />, { onTestFinished })

    await press(getInput(container), 'Backspace')
    await type(getInput(container), 'half')

    await act(async function () {
      container.querySelector('form')?.reset()
    })

    expect(getTags(container)).toEqual(['design'])
    expect(getInput(container).value).toBe('')
  })
})
