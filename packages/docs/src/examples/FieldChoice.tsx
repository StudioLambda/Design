import { Checkbox, Field } from '@studiolambda/design'

export function FieldChoice() {
  return (
    <Field error="Accept the terms to continue.">
      <Checkbox>I accept the terms</Checkbox>
    </Field>
  )
}
