import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { Calendar } from 'design:components/Calendar'
import { mount } from 'design:test-helpers'

function getFocused() {
  return document.activeElement?.getAttribute('aria-label')
}

async function press(key: string, shiftKey = false) {
  await act(async function () {
    document.activeElement?.dispatchEvent(
      new KeyboardEvent('keydown', { key, shiftKey, bubbles: true })
    )
  })
}

describe('Calendar', function () {
  it('moves focus across months and chooses the date', async function ({ expect, onTestFinished }) {
    const onChoose = vi.fn<(date: string) => void>()
    const container = mount(
      <Calendar
        value="2026-01-31"
        min="2025-01-01"
        max="2027-03-10"
        locale="en-GB"
        previousLabel="Previous month"
        nextLabel="Next month"
        onChoose={onChoose}
      />,
      { onTestFinished }
    )

    container.querySelector<HTMLElement>('[tabindex="0"]')?.focus()

    expect(getFocused()).toContain('31 January 2026')

    await press('PageDown')

    expect(getFocused()).toContain('28 February 2026')
    expect(container.querySelector('[aria-live]')?.textContent).toBe('February 2026')

    await press('ArrowRight')

    expect(getFocused()).toContain('1 March 2026')

    await press('Home')

    expect(getFocused()).toContain('23 February 2026')

    await press('End')
    await press('ArrowDown')

    expect(getFocused()).toContain('8 March 2026')

    await press('PageDown', true)
    await press('ArrowDown')

    // Stops at the last date allowed.
    expect(getFocused()).toContain('10 March 2027')

    await press('Enter')

    expect(onChoose.mock.calls).toEqual([['2027-03-10']])
  })
})
