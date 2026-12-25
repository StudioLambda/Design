import { Box, Heading, Stack, Text } from '@studiolambda/design'

export function BoxSurfaces() {
  return (
    <Stack>
      <Box surface="card">
        <Stack>
          <div>
            <Heading level={3}>Card</Heading>
            <Text tone="soft">Holds what people work with.</Text>
          </div>
          <Box surface="fill" corners="control" padding="medium">
            <Heading level={3}>Fill</Heading>
            <Text tone="soft">Groups something inside it.</Text>
          </Box>
        </Stack>
      </Box>
      <Box surface="float">
        <Heading level={3}>Float</Heading>
        <Text tone="soft">Is over something else.</Text>
      </Box>
    </Stack>
  )
}
