import { Box, DatePicker, Field } from '@studiolambda/design'

export function DatePickerRange() {
  return (
    <Box size="small">
      <Field label="Stay" name="stay">
        <DatePicker defaultValue={['', '']} />
      </Field>
    </Box>
  )
}
