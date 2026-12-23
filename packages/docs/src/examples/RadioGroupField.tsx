import { useId } from 'react'
import { Field, Radio, RadioGroup } from '@studiolambda/design'

export function RadioGroupField() {
  const name = useId()

  return (
    <Field label="Plan" hint="You can change it later." error="Choose a plan." required>
      <RadioGroup>
        <Radio name={name} value="free" required>
          Free
        </Radio>
        <Radio name={name} value="team" required>
          Team
        </Radio>
      </RadioGroup>
    </Field>
  )
}
