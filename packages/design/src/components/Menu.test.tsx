import { describe, it, vi, type TestContext } from 'vitest'
import { act } from 'react'
import { Menu } from 'design:components/Menu'
import { MenuItem } from 'design:components/MenuItem'
import { mount } from 'design:test-helpers'

/**
 * Renders a menu and opens it the way a browser reports it. happy-dom
 * has no popover, so closing is a mock.
 */
function setup(
  action: () => Promise<void>,
  { onTestFinished }: Pick<TestContext, 'onTestFinished'>
) {
  const container = mount(
    <Menu id="menu" label="Project">
      <MenuItem disabled action={action}>
        Move
      </MenuItem>
      <MenuItem action={action}>Rename</MenuItem>
      <MenuItem action={action}>Share</MenuItem>
      <MenuItem href="#settings">Settings</MenuItem>
    </Menu>,
    { onTestFinished }
  )

  const menu = container.querySelector<HTMLElement>('[role="menu"]')!
  const hidePopover = vi.fn<() => void>()

  menu.hidePopover = hidePopover

  act(function () {
    menu.dispatchEvent(Object.assign(new Event('toggle'), { newState: 'open' }))
  })

  function press(key: string, options: KeyboardEventInit = {}) {
    act(function () {
      document.activeElement?.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options })
      )
    })
  }

  return { menu, hidePopover, press, getFocused: () => document.activeElement?.textContent }
}

describe('Menu', function () {
  it('focuses the first available item, and skips the rest with the arrows', function ({
    expect,
    onTestFinished,
  }) {
    const { press, getFocused } = setup(async function () {}, { onTestFinished })

    expect(getFocused()).toBe('Rename')

    press('ArrowUp')
    expect(getFocused()).toBe('Settings')

    press('ArrowDown')
    expect(getFocused()).toBe('Rename')
  })

  it('finds an item by its first letters', function ({ expect, onTestFinished }) {
    const { press, getFocused } = setup(async function () {}, { onTestFinished })

    press('s')
    expect(getFocused()).toBe('Share')

    press('e')
    expect(getFocused()).toBe('Settings')
  })

  it('goes through the items of one letter when it is repeated', function ({
    expect,
    onTestFinished,
  }) {
    const { press, getFocused } = setup(async function () {}, { onTestFinished })

    press('s')
    press('s')
    expect(getFocused()).toBe('Settings')

    press('s')
    expect(getFocused()).toBe('Share')
  })

  it('runs the action once, and closes when it is done', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()

    const action = vi.fn<() => Promise<void>>(function () {
      return promise
    })

    const { menu, hidePopover, press } = setup(action, { onTestFinished })

    press('Enter', { repeat: true })
    expect(action).not.toHaveBeenCalled()

    press('Enter')
    press('Enter')
    expect(action).toHaveBeenCalledOnce()
    expect(hidePopover).not.toHaveBeenCalled()
    expect(menu.querySelector('[aria-busy="true"]')?.textContent).toBe('Rename')

    await act(async function () {
      resolve()
      await promise
    })

    expect(menu.querySelector('[aria-busy="true"]')).toBeNull()
    expect(hidePopover).toHaveBeenCalledOnce()
  })

  it('stays open when an unavailable item is pressed', function ({ expect, onTestFinished }) {
    const action = vi.fn<() => Promise<void>>()
    const { menu, hidePopover } = setup(action, { onTestFinished })

    act(function () {
      menu.querySelector<HTMLElement>('[aria-disabled="true"]')?.click()
    })

    expect(action).not.toHaveBeenCalled()
    expect(hidePopover).not.toHaveBeenCalled()
  })
})
