import { describe, it } from 'vitest'
import { act, useState } from 'react'
import { ActionSwitch } from 'design:components/ActionSwitch'
import { mount } from 'design:test-helpers'

describe('ActionSwitch', function () {
  it('moves at once, and goes back when the save fails', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<void>()

    const container = mount(
      <ActionSwitch checked={false} action={() => promise}>
        Public
      </ActionSwitch>,
      { onTestFinished }
    )

    const input = container.querySelector('input')

    await act(async function () {
      input?.click()
    })

    expect(input?.checked).toBe(true)
    expect(input?.getAttribute('aria-busy')).toBe('true')

    await act(async function () {
      resolve()
      await promise
    })

    expect(input?.checked).toBe(false)
    expect(input?.getAttribute('aria-busy')).toBe('false')
  })

  it('saves presses in order and shows the last one meanwhile', async function ({
    expect,
    onTestFinished,
  }) {
    const saves: { readonly value: boolean; readonly finish: () => void }[] = []

    function Setting() {
      const [isPublic, setIsPublic] = useState(false)

      async function save(value: boolean) {
        const { promise, resolve } = Promise.withResolvers<void>()

        saves.push({ value, finish: resolve })
        await promise
        setIsPublic(value)
      }

      return (
        <ActionSwitch checked={isPublic} action={save}>
          Public
        </ActionSwitch>
      )
    }

    const container = mount(<Setting />, { onTestFinished })
    const input = container.querySelector('input')

    await act(async function () {
      input?.click()
    })

    await act(async function () {
      input?.click()
    })

    expect(saves.map((save) => save.value)).toEqual([true])
    expect(input?.checked).toBe(false)

    await act(async function () {
      saves[0]?.finish()
    })

    expect(saves.map((save) => save.value)).toEqual([true, false])
    expect(input?.checked).toBe(false)

    await act(async function () {
      saves[1]?.finish()
    })

    expect(input?.checked).toBe(false)
    expect(input?.getAttribute('aria-busy')).toBe('false')
  })
})
