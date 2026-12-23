import { describe, it } from 'vitest'
import { act } from 'react'
import { moveFocus } from 'design:moveFocus'
import { mount } from 'design:test-helpers'

interface BarProps {
  readonly orientation?: 'horizontal' | 'vertical'
  readonly direction?: 'ltr' | 'rtl'
}

function Bar({ orientation = 'horizontal', direction = 'ltr' }: BarProps) {
  return (
    <div style={{ direction }} onKeyDown={(event) => moveFocus(event, 'button', orientation)}>
      <button>one</button>
      <button>two</button>
      <button>three</button>
    </div>
  )
}

/**
 * Presses a key on the focused element, and says where focus went and
 * whether the browser would still act on the key.
 */
function press(key: string, options?: KeyboardEventInit) {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options })

  act(function () {
    document.activeElement?.dispatchEvent(event)
  })

  return [document.activeElement?.textContent, event.defaultPrevented]
}

describe('moveFocus', function () {
  it('goes around at the ends, and to them with Home and End', function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<Bar />, { onTestFinished })

    container.querySelector('button')?.focus()

    expect(press('ArrowLeft')).toEqual(['three', true])
    expect(press('ArrowRight')).toEqual(['one', true])
    expect(press('End')).toEqual(['three', true])
    expect(press('Home')).toEqual(['one', true])
  })

  it('turns the arrows around in right-to-left text', function ({ expect, onTestFinished }) {
    const container = mount(<Bar direction="rtl" />, { onTestFinished })

    container.querySelector('button')?.focus()

    expect(press('ArrowLeft')).toEqual(['two', true])
    expect(press('ArrowRight')).toEqual(['one', true])
  })

  it('leaves the other arrows and browser shortcuts alone', function ({ expect, onTestFinished }) {
    const container = mount(<Bar orientation="vertical" />, { onTestFinished })

    container.querySelector('button')?.focus()

    expect(press('ArrowRight')).toEqual(['one', false])
    expect(press('ArrowDown', { altKey: true })).toEqual(['one', false])
    expect(press('End', { ctrlKey: true })).toEqual(['one', false])
    expect(press('ArrowDown')).toEqual(['two', true])
  })
})
