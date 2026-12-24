import { Box, Input, Stack } from '@studiolambda/design'

export function InputSize() {
  return (
    <Box size="small">
      <Stack>
        <Input size="small" aria-label="Small" placeholder="Small" />
        <Input size="medium" aria-label="Medium" placeholder="Medium" />
        <Input size="large" aria-label="Large" placeholder="Large" />
      </Stack>
    </Box>
  )
}
