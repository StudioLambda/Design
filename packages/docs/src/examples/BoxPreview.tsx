import { Box, Heading, Link, Stack, Text } from '@studiolambda/design'

export function BoxPreview() {
  return (
    <Box as="article" surface="panel">
      <Stack gap="tiny" align="start">
        <Heading level={3}>Lambda Query</Heading>
        <Text tone="soft">Asynchronous data management for any framework.</Text>
        <Link variant="standalone" href="https://github.com/StudioLambda/Query">
          GitHub
        </Link>
      </Stack>
    </Box>
  )
}
