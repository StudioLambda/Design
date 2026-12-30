import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { CodeInput } from 'design:components/CodeInput'
import { mount, type } from 'design:test-helpers'

// That of happy-dom goes through the setter of React, which then sees no
// change, and leaves the caret at the end. In a browser it does neither.
HTMLInputElement.prototype.setRangeText = function (
  this: HTMLInputElement,
  text: string,
  start: unknown = 0,
  end: unknown = 0
) {
  const { value } = this

  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
    this,
    value.slice(0, Number(start)) + text + value.slice(Number(end))
  )
  this.setSelectionRange(Number(start) + text.length, Number(start) + text.length)
}

function getInput(container: HTMLElement) {
  return container.querySelector('input')!
}

function getPosition(input: HTMLInputElement) {
  return input.closest<HTMLElement>('[style]')!.style.getPropertyValue('--_position')
}

async function paste(input: HTMLInputElement, text: string) {
  const clipboardData = new DataTransfer()

  clipboardData.setData('text', text)

  await act(async function () {
    input.dispatchEvent(
      new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData })
    )
  })
}

describe('CodeInput', function () {
  it('has as many boxes as the code has characters', function ({ expect, onTestFinished }) {
    const container = mount(<CodeInput length={9} />, { onTestFinished })

    // The mark is hidden from screen readers too.
    expect(container.querySelectorAll('[aria-hidden]')).toHaveLength(9 + 1)
    expect(getInput(container).maxLength).toBe(9)
  })

  it('pastes a code without its space, over what was there', async function ({
    expect,
    onTestFinished,
  }) {
    const onChange = vi.fn<(value: string) => void>()
    const input = getInput(
      mount(
        <CodeInput defaultValue="99" onChange={(event) => onChange(event.currentTarget.value)} />,
        { onTestFinished }
      )
    )

    await paste(input, ' 123 456\n')

    expect(input.value).toBe('123456')
    expect(onChange).toHaveBeenCalledExactlyOnceWith('123456')
    expect(getPosition(input)).toBe('5')
  })

  it('pastes a part of a code where the caret is', async function ({ expect, onTestFinished }) {
    const input = getInput(mount(<CodeInput defaultValue="1256" />, { onTestFinished }))

    input.setSelectionRange(2, 2)
    await paste(input, '3-4')

    expect(input.value).toBe('123456')
    expect(getPosition(input)).toBe('4')
  })

  it('leaves out what is not part of a code', async function ({ expect, onTestFinished }) {
    const digits = getInput(mount(<CodeInput />, { onTestFinished }))
    const letters = getInput(mount(<CodeInput characters="any" />, { onTestFinished }))

    await type(digits, '12a 3')
    await type(letters, 'K7-qp')

    expect(digits.value).toBe('123')
    expect(letters.value).toBe('K7qp')
  })

  it('marks the box after a value that the caller sets', function ({ expect, onTestFinished }) {
    const input = getInput(mount(<CodeInput value="123" readOnly />, { onTestFinished }))

    expect(getPosition(input)).toBe('3')
  })
})
