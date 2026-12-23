import { Badge, Heading, Stack } from '@studiolambda/design'

export function BadgeWithHeading() {
  return (
    <Stack direction="row" gap="small">
      <Heading level={3}>Arkoren</Heading>
      <Badge>Before 1.0</Badge>
    </Stack>
  )
}
