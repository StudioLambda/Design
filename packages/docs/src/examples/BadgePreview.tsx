import { Badge, Stack } from '@studiolambda/design'

export function BadgePreview() {
  return (
    <Stack direction="row" gap="small">
      <Badge>Routing</Badge>
      <Badge variant="solid">Validation</Badge>
      <Badge>Sessions</Badge>
      <Badge variant="solid">Database</Badge>
      <Badge>Storage</Badge>
      <Badge>Scheduling</Badge>
    </Stack>
  )
}
