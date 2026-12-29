import { act, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { type TestContext } from 'vitest'

/**
 * Renders into a container that belongs to one test, and removes both
 * the root and the container when that test finishes.
 */
export function mount(node: ReactNode, { onTestFinished }: Pick<TestContext, 'onTestFinished'>) {
  const container = document.createElement('div')
  const root = createRoot(container)

  document.body.appendChild(container)

  onTestFinished(function () {
    act(function () {
      root.unmount()
    })

    container.remove()
  })

  act(function () {
    root.render(node)
  })

  return container
}

/**
 * Types over the whole text of an input, which stays controlled.
 */
export async function type(input: HTMLInputElement, text: string) {
  await act(async function () {
    // Past the setter of React, so that it sees a change.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

/**
 * Presses a key on an element, and gives back the event to tell whether
 * it was handled.
 */
export async function press(element: Element, key: string, options: KeyboardEventInit = {}) {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options })

  await act(async function () {
    element.dispatchEvent(event)
  })

  return event
}
