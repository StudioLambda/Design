import { DateRangePicker, Field } from '@studiolambda/design'

export function DateRangePickerLimits() {
  return (
    <Field
      label="Festival days"
      hint="Between 1 and 20 June 2027"
      name="days"
      style={{ width: 320, maxWidth: '100%' }}>
      <DateRangePicker
        min="2027-06-01"
        max="2027-06-20"
        defaultValue={['2027-06-08', '2027-06-16']}
      />
    </Field>
  )
}
