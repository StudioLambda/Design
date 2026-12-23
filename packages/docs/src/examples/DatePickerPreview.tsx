import { Box, DatePicker, Field } from '@studiolambda/design'

export function DatePickerPreview() {
  return (
    <Box size="small">
      <Field label="Date" name="date">
        <DatePicker />
      </Field>
    </Box>
  )
}
