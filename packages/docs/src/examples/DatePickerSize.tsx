import { Box, DatePicker, Stack } from '@studiolambda/design'

export function DatePickerSize() {
  return (
    <Box size="small">
      <Stack>
        <DatePicker size="small" aria-label="Small" defaultValue="2027-03-14" />
        <DatePicker size="medium" aria-label="Medium" defaultValue="2027-03-14" />
        <DatePicker size="large" aria-label="Large" defaultValue="2027-03-14" />
      </Stack>
    </Box>
  )
}
