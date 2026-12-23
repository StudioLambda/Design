import { useId } from 'react'
import { Radio } from '@studiolambda/design'

export function RadioPreview() {
  const name = useId()

  return (
    <div role="radiogroup" aria-label="View">
      <Radio name={name} value="list" defaultChecked>
        List
      </Radio>
      <Radio name={name} value="grid">
        Grid
      </Radio>
    </div>
  )
}
