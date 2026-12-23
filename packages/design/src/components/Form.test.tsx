import { describe, it } from 'vitest'
import { act, useActionState, type ReactNode } from 'react'
import { Field } from 'design:components/Field'
import { Form } from 'design:components/Form'
import { Input } from 'design:components/Input'
import { SubmitButton } from 'design:components/SubmitButton'
import { mount } from 'design:test-helpers'

type Errors = Record<string, ReactNode>

interface SignUpProps {
  readonly submit: (data: FormData) => Promise<Errors>
}

function SignUp({ submit }: SignUpProps) {
  const [errors, action] = useActionState((_errors: Errors, data: FormData) => submit(data), {})

  return (
    <Form action={action} errors={errors}>
      <Field label="Name" name="name">
        <Input />
      </Field>
      <Field label="Email" name="email">
        <Input />
      </Field>
      <SubmitButton>Sign up</SubmitButton>
    </Form>
  )
}

/**
 * Records whether each reset was cancelled. happy-dom clears the fields
 * even then, so their values would prove nothing.
 */
function recordResets(container: HTMLElement) {
  const resets: string[] = []

  container.addEventListener('reset', function (event) {
    resets.push(event.defaultPrevented ? 'cancelled' : 'done')
  })

  return resets
}

describe('Form', function () {
  it('shows the errors, keeps the values and focuses the first invalid control', async function ({
    expect,
    onTestFinished,
  }) {
    const submit = async () => ({ email: 'Already in use' })
    const container = mount(<SignUp submit={submit} />, { onTestFinished })
    const resets = recordResets(container)
    const email = container.querySelector<HTMLInputElement>('[name="email"]')

    await act(async function () {
      container.querySelector('button')?.click()
    })

    expect(container.textContent).toContain('Already in use')
    expect(email?.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(email)
    expect(resets).toEqual(['cancelled'])
  })

  it('keeps the values each time it fails with the same errors', async function ({
    expect,
    onTestFinished,
  }) {
    const errors = { email: 'Already in use' }
    const container = mount(<SignUp submit={async () => errors} />, { onTestFinished })
    const resets = recordResets(container)
    const button = container.querySelector('button')

    await act(async function () {
      button?.click()
    })

    button?.focus()

    await act(async function () {
      button?.click()
    })

    expect(resets).toEqual(['cancelled', 'cancelled'])
    expect(document.activeElement).toBe(container.querySelector('[name="email"]'))
  })

  it('lets the person reset the form after a failed submit', async function ({
    expect,
    onTestFinished,
  }) {
    const submit = async () => ({ email: 'Already in use' })
    const container = mount(<SignUp submit={submit} />, { onTestFinished })
    const resets = recordResets(container)

    await act(async function () {
      container.querySelector('button')?.click()
    })

    act(function () {
      container.querySelector('form')?.reset()
    })

    expect(resets).toEqual(['cancelled', 'done'])
  })

  it('stays busy and ignores presses, then resets when it works', async function ({
    expect,
    onTestFinished,
  }) {
    const { promise, resolve } = Promise.withResolvers<Errors>()
    let calls = 0

    function submit() {
      calls += 1

      return promise
    }

    const container = mount(<SignUp submit={submit} />, { onTestFinished })
    const resets = recordResets(container)
    const button = container.querySelector('button')

    await act(async function () {
      button?.click()
    })

    await act(async function () {
      button?.click()
    })

    expect(calls).toBe(1)
    expect(button?.getAttribute('aria-busy')).toBe('true')
    expect(resets).toEqual([])

    await act(async function () {
      resolve({})
      await promise
    })

    expect(button?.getAttribute('aria-busy')).toBe('false')
    expect(resets).toEqual(['done'])
  })
})
