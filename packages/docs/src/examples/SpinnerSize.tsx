import { Heading, Spinner, Stack, Text } from '@studiolambda/design'

export function SpinnerSize() {
  return (
    <Stack>
      <Heading level={3} size="heading">
        <Spinner /> Publishing
      </Heading>
      <Text>
        <Spinner /> Publishing
      </Text>
      <Text size="small" tone="soft">
        <Spinner /> Publishing
      </Text>
    </Stack>
  )
}
