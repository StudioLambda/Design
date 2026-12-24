import { Badge, Stack } from '@studiolambda/design'

export function BadgeSize() {
  return (
    <Stack direction="row">
      <Badge size="small">Small</Badge>
      <Badge size="medium">Medium</Badge>
      <Badge size="large">Large</Badge>
    </Stack>
  )
}
