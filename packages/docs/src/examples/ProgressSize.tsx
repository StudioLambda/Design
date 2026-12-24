import { Box, Progress, Stack } from '@studiolambda/design'

export function ProgressSize() {
  return (
    <Box size="small">
      <Stack>
        <Progress size="small" label="Small" value={0.6} />
        <Progress size="medium" label="Medium" value={0.6} />
        <Progress size="large" label="Large" value={0.6} />
      </Stack>
    </Box>
  )
}
