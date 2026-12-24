import { Box, Stack, Textarea } from '@studiolambda/design'

export function TextareaSize() {
  return (
    <Box size="small">
      <Stack>
        <Textarea size="small" aria-label="Small" placeholder="Small" rows={2} />
        <Textarea size="medium" aria-label="Medium" placeholder="Medium" rows={2} />
        <Textarea size="large" aria-label="Large" placeholder="Large" rows={2} />
      </Stack>
    </Box>
  )
}
