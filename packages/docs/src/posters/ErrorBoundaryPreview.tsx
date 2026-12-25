import { Button, Stack, Text } from '@studiolambda/design'

export function ErrorBoundaryPreview() {
  return (
    <Stack align="center">
      <Text>Something went wrong.</Text>
      <Button>Try again</Button>
    </Stack>
  )
}
