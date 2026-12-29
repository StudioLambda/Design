import { describe, it, vi } from 'vitest'
import { act, useState } from 'react'
import { ErrorBoundary } from 'design:components/ErrorBoundary'
import { InlineEdit } from 'design:components/InlineEdit'
import { mount, press, type } from 'design:test-helpers'

function getButton(container: HTMLElement) {
  return container.querySelector('button')
}

function getInput(container: HTMLElement) {
  return container.querySelector('input')!
}

async function edit(container: HTMLElement, text: string) {
  await act(async function () {
    getButton(container)?.click()
  })

  await type(getInput(container), text)
}

describe('InlineEdit', function () {
  it('saves with Enter, shows the new text at once and waits for the save', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const saves: string[] = []

    function Project() {
      const [name, setName] = useState('Lambda')

      async function rename(value: string) {
        saves.push(value)
        await promise
        setName(value)
      }

      return <InlineEdit label="Name" value={name} action={rename} />
    }

    const container = mount(<Project />, { onTestFinished })

    await edit(container, '  Design ')

    // Or it would send a form around it.
    expect((await press(getInput(container), 'Enter')).defaultPrevented).toBe(true)
    expect(saves).toEqual(['Design'])
    expect(getButton(container)?.getAttribute('aria-label')).toBe('Name: Design')
    expect(getButton(container)?.getAttribute('aria-busy')).toBe('true')
    expect(document.activeElement).toBe(getButton(container))

    await act(async function () {
      getButton(container)?.click()
    })

    expect(getInput(container)).toBeNull()

    await act(async function () {
      resolve()
    })

    expect(getButton(container)?.getAttribute('aria-label')).toBe('Name: Design')
    expect(getButton(container)?.getAttribute('aria-busy')).toBe('false')
  })

  it('goes back to the saved text when the action settles without a new one', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const container = mount(<InlineEdit label="Name" value="Lambda" action={() => promise} />, {
      onTestFinished,
    })

    await edit(container, 'Design')
    await press(getInput(container), 'Enter')

    expect(getButton(container)?.textContent).toBe('Design')

    await act(async function () {
      resolve()
    })

    expect(getButton(container)?.textContent).toBe('Lambda')
  })

  it('hands a rejection to the error boundary', async function ({ expect, onTestFinished }) {
    // React reports what a boundary catches.
    const report = vi.spyOn(console, 'error').mockImplementation(() => {})

    onTestFinished(() => report.mockRestore())

    const { promise, reject } = Promise.withResolvers<void>()
    const container = mount(
      <ErrorBoundary fallback={<p>Not saved</p>}>
        <InlineEdit label="Name" value="Lambda" action={() => promise} />
      </ErrorBoundary>,
      { onTestFinished }
    )

    await edit(container, 'Design')
    await press(getInput(container), 'Enter')

    await act(async function () {
      reject(new Error('offline'))
    })

    expect(container.textContent).toBe('Not saved')
  })

  it('does not save with Escape', async function ({ expect, onTestFinished }) {
    const action = vi.fn<(value: string) => Promise<void>>(async () => {})
    const container = mount(<InlineEdit label="Name" value="Lambda" action={action} />, {
      onTestFinished,
    })

    await edit(container, 'Design')

    // Or it would close a dialog around it.
    expect((await press(getInput(container), 'Escape')).defaultPrevented).toBe(true)
    expect(action).not.toHaveBeenCalled()
    expect(getButton(container)?.textContent).toBe('Lambda')
    expect(document.activeElement).toBe(getButton(container))

    await edit(container, 'Design')

    expect(getInput(container).value).toBe('Design')
  })

  it('saves once when the input is left', async function ({ expect, onTestFinished }) {
    const action = vi.fn<(value: string) => Promise<void>>(async () => {})
    const container = mount(<InlineEdit label="Name" value="Lambda" action={action} />, {
      onTestFinished,
    })

    await edit(container, 'Design')

    await act(async function () {
      getInput(container).focus()
      getInput(container).blur()
    })

    expect(action.mock.calls).toEqual([['Design']])
    expect(getInput(container)).toBeNull()
  })

  it('saves neither the same text nor an empty one that is required', async function ({
    expect,
    onTestFinished,
  }) {
    const action = vi.fn<(value: string) => Promise<void>>(async () => {})
    const container = mount(<InlineEdit label="Name" value="Lambda" action={action} required />, {
      onTestFinished,
    })

    await edit(container, 'Lambda ')
    await press(getInput(container), 'Enter')
    await edit(container, '  ')
    await press(getInput(container), 'Enter')

    expect(action).not.toHaveBeenCalled()
    expect(getButton(container)?.textContent).toBe('Lambda')
  })

  it('leaves Enter to the input method while composing', async function ({
    expect,
    onTestFinished,
  }) {
    const action = vi.fn<(value: string) => Promise<void>>(async () => {})
    const container = mount(<InlineEdit label="Name" value="Lambda" action={action} />, {
      onTestFinished,
    })

    await edit(container, 'かな')
    await press(getInput(container), 'Enter', { isComposing: true })

    expect(action).not.toHaveBeenCalled()
    expect(getInput(container).value).toBe('かな')
  })
})
