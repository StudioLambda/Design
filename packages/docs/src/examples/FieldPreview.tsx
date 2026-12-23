import { Field, Input } from '@studiolambda/design'

export function FieldPreview() {
  return (
    <Field label="Email" hint="We only use it to sign you in." style={{ width: 320 }}>
      <Input type="email" autoComplete="email" />
    </Field>
  )
}
