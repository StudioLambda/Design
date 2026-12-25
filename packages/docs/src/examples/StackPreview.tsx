import { Box, Stack } from '@studiolambda/design'

export function StackPreview() {
  return (
    <Stack gap="small">
      <Box surface="card">First</Box>
      <Box surface="card">Second</Box>
      <Box surface="card">Third</Box>
    </Stack>
  )
}
