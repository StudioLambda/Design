import { Box, Stack } from '@studiolambda/design'

export function StackPreview() {
  return (
    <Stack gap="small">
      <Box surface="fill">First</Box>
      <Box surface="fill">Second</Box>
      <Box surface="fill">Third</Box>
    </Stack>
  )
}
