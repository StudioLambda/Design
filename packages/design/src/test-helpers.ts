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
