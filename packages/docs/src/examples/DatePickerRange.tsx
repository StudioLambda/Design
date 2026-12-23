import { DatePicker, Field } from '@studiolambda/design'

export function DatePickerRange() {
  return (
    <Field label="Stay" name="stay" style={{ width: 320 }}>
      <DatePicker defaultValue={['', '']} />
    </Field>
  )
}
