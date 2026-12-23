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

  it('ignores presses until the save settles', async function ({ expect, onTestFinished }) {
    const { promise, resolve } = Promise.withResolvers<void>()
    const saves: boolean[] = []

    function Setting() {
      const [isPublic, setIsPublic] = useState(false)

      async function save(value: boolean) {
        saves.push(value)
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

    expect(saves).toEqual([true])
    expect(input?.checked).toBe(true)

    await act(async function () {
      resolve()
    })

    expect(input?.checked).toBe(true)

    await act(async function () {
      input?.click()
    })

    expect(saves).toEqual([true, false])
  })
})
