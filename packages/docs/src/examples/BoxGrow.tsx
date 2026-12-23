import { Box, Button, Heading, Stack, Text } from '@studiolambda/design'

export function BoxGrow() {
  return (
    <Stack direction="row" wrap={false}>
      <Box grow>
        <Heading level={3}>Weekly summary</Heading>
        <Text tone="soft">One email every Monday, with what changed in your projects.</Text>
      </Box>
      <Button>Edit</Button>
    </Stack>
  )
}
