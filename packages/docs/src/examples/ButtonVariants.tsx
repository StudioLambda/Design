import { Button, Stack } from '@studiolambda/design'

export function ButtonVariants() {
  return (
    <Stack direction="row" gap="small">
      <Button variant="solid">Publish</Button>
      <Button>Save draft</Button>
      <Button variant="bare">Discard</Button>
      <Button variant="danger">Delete</Button>
    </Stack>
  )
}
