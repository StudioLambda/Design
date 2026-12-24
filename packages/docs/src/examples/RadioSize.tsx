import { useId } from 'react'
import { Radio, Stack } from '@studiolambda/design'

export function RadioSize() {
  const name = useId()

  return (
    <Stack gap="small">
      <Radio size="small" name={name} value="small">
        Small
      </Radio>
      <Radio size="medium" name={name} value="medium" defaultChecked>
        Medium
      </Radio>
      <Radio size="large" name={name} value="large">
        Large
      </Radio>
    </Stack>
  )
}
