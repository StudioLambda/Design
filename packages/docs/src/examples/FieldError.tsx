import { Field, Input } from '@studiolambda/design'

export function FieldError() {
  return (
    <Field
      label="Username"
      hint="Letters and numbers only."
      error="This username is taken. Try another one."
      required
      style={{ width: 320 }}>
      <Input defaultValue="ada" />
    </Field>
  )
}
