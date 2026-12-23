import { Field, NumberField } from '@studiolambda/design'

export function NumberFieldPreview() {
  return (
    <Field label="Guests" name="guests" style={{ width: 320 }}>
      <NumberField min={1} max={12} defaultValue={2} />
    </Field>
  )
}
