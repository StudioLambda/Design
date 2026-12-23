import { DateRangePicker, Field } from '@studiolambda/design'

export function DateRangePickerPreview() {
  return (
    <Field label="Stay" name="stay" style={{ width: 320 }}>
      <DateRangePicker />
    </Field>
  )
}
