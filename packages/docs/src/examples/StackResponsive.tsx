import { Box, Stack } from '@studiolambda/design'

export function StackResponsive() {
  return (
    <Stack direction={{ base: 'column', medium: 'row' }} gap={{ base: 'small', medium: 'large' }}>
      <Box surface="card">First</Box>
      <Box surface="card">Second</Box>
      <Box surface="card">Third</Box>
    </Stack>
  )
}
