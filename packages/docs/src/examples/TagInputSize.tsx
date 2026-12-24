import { Box, Stack, TagInput } from '@studiolambda/design'

export function TagInputSize() {
  return (
    <Box size="small">
      <Stack>
        <TagInput size="small" aria-label="Small" defaultValue={['Design', 'Type']} />
        <TagInput size="medium" aria-label="Medium" defaultValue={['Design', 'Type']} />
        <TagInput size="large" aria-label="Large" defaultValue={['Design', 'Type']} />
      </Stack>
    </Box>
  )
}
