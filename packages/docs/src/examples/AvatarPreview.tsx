import { Avatar, Stack } from '@studiolambda/design'

export function AvatarPreview() {
  return (
    <Stack direction="row">
      <Avatar size="large" name="Ana Puig" src="/portrait.svg" status="online" />
      <Avatar size="large" name="Marc Vila" />
      <Avatar size="large" />
    </Stack>
  )
}
