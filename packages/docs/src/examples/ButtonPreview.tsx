import { Button, Stack } from '@studiolambda/design'

export function ButtonPreview() {
  return (
    <Stack direction="row" gap="small">
      <Button variant="solid">Save</Button>
      <Button>Cancel</Button>
    </Stack>
  )
}
