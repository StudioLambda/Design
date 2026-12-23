import { Box, DatePicker, Field } from '@studiolambda/design'

export function DatePickerLimits() {
  return (
    <Box size="small">
      <Field label="Arrival" hint="From 10 to 24 July 2027" name="arrival">
        <DatePicker defaultValue="2027-07-12" min="2027-07-10" max="2027-07-24" />
      </Field>
    </Box>
  )
}
