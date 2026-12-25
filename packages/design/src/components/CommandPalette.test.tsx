import { describe, it, vi } from 'vitest'
import { act } from 'react'
import { CommandPalette, type CommandGroup } from 'design:components/CommandPalette'
import { mount } from 'design:test-helpers'

function getGroups(action = async () => {}): readonly CommandGroup[] {
  return [
    { title: 'Go to', commands: [{ label: 'Settings', href: '#settings' }] },
    { title: 'Do', commands: [{ label: 'New project', hint: 'N', action }] },
  ]
}

async function pressShortcut(target: Node, isHandled = false) {
  const event = new KeyboardEvent('keydown', {
    key: 'k',
    ctrlKey: true,
    bubbles: true,
    cancelable: true,
  })

  if (isHandled) {
    event.preventDefault()
  }

  await act(async function () {
    target.dispatchEvent(event)
  })
}

async function type(input: HTMLInputElement, text: string) {
  await act(async function () {
    // Past the setter of React, so that it sees a change.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

describe('CommandPalette', function () {
  it('finds a command by its keywords', async function ({ expect, onTestFinished }) {
    const groups = [
      {
        title: 'Go to',
        commands: [
          { label: 'Dialog', keywords: 'modal drawer', href: '#dialog' },
          { label: 'Menu', href: '#menu' },
        ],
      },
    ]
    const container = mount(<CommandPalette title="Commands" shortcut="k" groups={groups} />, {
      onTestFinished,
    })

    await pressShortcut(container)
    await type(container.querySelector('input')!, 'modal')

    const options = container.querySelectorAll('[role="option"]')

    expect(options).toHaveLength(1)
    expect(options[0]?.textContent).toContain('Dialog')
  })

  it('runs the match with Enter once at a time, closes, and opens clean', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const action = vi.fn<() => Promise<void>>(() => promise)
    const container = mount(
      <CommandPalette title="Commands" shortcut="k" groups={getGroups(action)} />,
      { onTestFinished }
    )

    const dialog = container.querySelector('dialog')!
    const input = container.querySelector('input')!

    await pressShortcut(container)

    expect(dialog.open).toBe(true)

    await type(input, 'project new')

    expect(container.querySelectorAll('[role="option"]')).toHaveLength(1)

    await act(async function () {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })

    expect(action).toHaveBeenCalledOnce()
    expect(dialog.open).toBe(false)
    expect(input.value).toBe('')
    expect(container.querySelectorAll('[role="option"]')).toHaveLength(2)

    const command = container.querySelectorAll<HTMLElement>('[role="option"]')[1]

    await act(async function () {
      command?.click()
    })

    expect(action).toHaveBeenCalledOnce()

    await act(async function () {
      resolve()
    })

    await act(async function () {
      command?.click()
    })

    expect(action).toHaveBeenCalledTimes(2)
  })

  it('leaves the shortcut to whatever handled it first', async function ({
    expect,
    onTestFinished,
  }) {
    const container = mount(<CommandPalette title="Commands" shortcut="k" groups={getGroups()} />, {
      onTestFinished,
    })

    await pressShortcut(container, true)

    expect(container.querySelector('dialog')?.open).toBe(false)
  })

  it('does not open from an inert part of the page', async function ({ expect, onTestFinished }) {
    const container = mount(
      <>
        <div inert>
          <CommandPalette title="Inert" shortcut="k" groups={getGroups()} />
        </div>
        <CommandPalette title="Commands" shortcut="k" groups={getGroups()} />
      </>,
      { onTestFinished }
    )

    const [inert, palette] = container.querySelectorAll('dialog')

    await pressShortcut(container)

    expect(inert?.open).toBe(false)
    expect(palette?.open).toBe(true)
  })
})
