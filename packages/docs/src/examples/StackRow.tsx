import { Button, Stack, Text } from '@studiolambda/design'

export function StackRow() {
  return (
    <Stack direction="row" justify="between">
      <Text>Three unsaved changes</Text>
      <Stack direction="row" gap="small">
        <Button>Discard</Button>
        <Button variant="solid">Save</Button>
      </Stack>
    </Stack>
  )
}
