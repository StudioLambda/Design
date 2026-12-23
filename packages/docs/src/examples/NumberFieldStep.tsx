import { Field, NumberField } from '@studiolambda/design'

export function NumberFieldStep() {
  return (
    <Field
      label="Weight"
      hint="In kilograms, in steps of half"
      name="weight"
      style={{ width: 320, maxWidth: '100%' }}>
      <NumberField min={0} step={0.5} defaultValue={2.5} />
    </Field>
  )
}
