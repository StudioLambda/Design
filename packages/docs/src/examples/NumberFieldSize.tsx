import { Box, NumberField, Stack } from '@studiolambda/design'

export function NumberFieldSize() {
  return (
    <Box size="small">
      <Stack>
        <NumberField size="small" aria-label="Small" defaultValue={2} />
        <NumberField size="medium" aria-label="Medium" defaultValue={2} />
        <NumberField size="large" aria-label="Large" defaultValue={2} />
      </Stack>
    </Box>
  )
}
