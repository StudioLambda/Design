import { Button, Stack, Text } from '@studiolambda/design'

export function ButtonDisabled() {
  return (
    <Stack gap="small">
      <Stack direction="row" gap="small">
        <Button variant="solid" disabled>
          Publish
        </Button>
        <Button disabled>Save draft</Button>
        <Button variant="bare" disabled>
          Discard
        </Button>
      </Stack>
      <Text size="small" tone="soft">
        There are no changes yet.
      </Text>
    </Stack>
  )
}
