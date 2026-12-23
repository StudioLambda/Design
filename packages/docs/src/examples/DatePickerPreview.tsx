import { DatePicker, Field } from '@studiolambda/design'

export function DatePickerPreview() {
  return (
    <Field label="Date" name="date" style={{ width: 320 }}>
      <DatePicker />
    </Field>
  )
}
