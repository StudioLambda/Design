import { describe, it } from 'vitest'
import { Field } from 'design:components/Field'
import { Input } from 'design:components/Input'
import { Radio } from 'design:components/Radio'
import { RadioGroup } from 'design:components/RadioGroup'
import { Switch } from 'design:components/Switch'
import { mount } from 'design:test-helpers'

describe('Field', function () {
  it('names, describes and marks the control', function ({ expect, onTestFinished }) {
    const container = mount(
      <Field label="Email" hint="For signing in" error="Enter your email" name="email" required>
        <Input />
      </Field>,
      { onTestFinished }
    )

    const input = container.querySelector('input')
    const describedBy = input?.getAttribute('aria-describedby')?.split(' ') ?? []
    const descriptions = describedBy.map(
      (id) => container.querySelector(`[id="${id}"]`)?.textContent
    )

    expect(container.querySelector('label')?.htmlFor).toBe(input?.id)
    expect(descriptions).toEqual(['For signing in', 'Enter your email'])
    expect(input?.getAttribute('aria-invalid')).toBe('true')
    expect(input?.name).toBe('email')
    expect(input?.required).toBe(true)
  })

  it('lets the props of the control win', function ({ expect, onTestFinished }) {
    const container = mount(
      <Field label="Email" error="Enter your email" name="email" required>
        <Input name="contact" required={false} aria-describedby="note" />
      </Field>,
      { onTestFinished }
    )

    const input = container.querySelector('input')

    expect(input?.name).toBe('contact')
    expect(input?.required).toBe(false)
    expect(input?.getAttribute('aria-describedby')).toBe('note')
  })

  it('connects a Switch, which keeps its own hint', function ({ expect, onTestFinished }) {
    const container = mount(
      <Field name="digest" error="Not saved">
        <Switch hint="Every Monday">Weekly summary</Switch>
      </Field>,
      { onTestFinished }
    )

    const input = container.querySelector('input')
    const texts = input
      ?.getAttribute('aria-describedby')
      ?.split(' ')
      .map((id) => document.getElementById(id)?.textContent)

    expect(input?.name).toBe('digest')
    expect(input?.getAttribute('aria-invalid')).toBe('true')
    expect(texts).toEqual(['Every Monday', 'Not saved'])
  })

  it('names a group, which a native label cannot do', function ({ expect, onTestFinished }) {
    const container = mount(
      <Field label="Plan" error="Choose a plan">
        <RadioGroup>
          <Radio name="plan">Free</Radio>
        </RadioGroup>
      </Field>,
      { onTestFinished }
    )

    const group = container.querySelector('fieldset')

    expect(group?.getAttribute('aria-labelledby')).toBe(container.querySelector('label')?.id)
    expect(group?.getAttribute('aria-invalid')).toBe('true')
  })
})
