import { Field, Input } from '@studiolambda/design'

export function InputValidation() {
  return (
    <Field label="Website" hint="It starts with https://" required style={{ width: 320 }}>
      <Input type="url" />
    </Field>
  )
}
