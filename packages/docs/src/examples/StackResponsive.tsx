import { Box, Stack } from '@studiolambda/design'

export function StackResponsive() {
  return (
    <Stack direction={{ base: 'column', medium: 'row' }} gap={{ base: 'small', medium: 'large' }}>
      <Box surface="panel">First</Box>
      <Box surface="panel">Second</Box>
      <Box surface="panel">Third</Box>
    </Stack>
  )
}
