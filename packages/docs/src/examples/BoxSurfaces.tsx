import { Box, Heading, Stack, Text } from '@studiolambda/design'

export function BoxSurfaces() {
  return (
    <Stack>
      <Box surface="panel">
        <Heading level={3}>Panel</Heading>
        <Text tone="soft">Lifts content off the page.</Text>
      </Box>
      <Box surface="fill">
        <Heading level={3}>Fill</Heading>
        <Text tone="soft">Groups content quietly.</Text>
      </Box>
      <Box surface="panel" padding="small" corners="surface">
        <Box surface="floor">
          <Heading level={3}>Floor</Heading>
          <Text tone="soft">Holds something on display.</Text>
        </Box>
      </Box>
    </Stack>
  )
}
