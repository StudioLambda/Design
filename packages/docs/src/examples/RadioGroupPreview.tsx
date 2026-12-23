import { useId } from 'react'
import { Radio, RadioGroup } from '@studiolambda/design'

export function RadioGroupPreview() {
  const name = useId()

  return (
    <RadioGroup legend="Delivery">
      <Radio name={name} value="post" defaultChecked>
        By post
      </Radio>
      <Radio name={name} value="courier">
        By courier
      </Radio>
      <Radio name={name} value="collect">
        I will collect it
      </Radio>
    </RadioGroup>
  )
}
