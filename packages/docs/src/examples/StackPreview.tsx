import { Card, Stack } from '@studiolambda/design'

export function StackPreview() {
  return (
    <Stack gap="small">
      <Card variant="flat">First</Card>
      <Card variant="flat">Second</Card>
      <Card variant="flat">Third</Card>
    </Stack>
  )
}
