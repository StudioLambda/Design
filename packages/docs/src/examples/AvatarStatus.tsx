import { Avatar, Stack } from '@studiolambda/design'

export function AvatarStatus() {
  return (
    <Stack direction="row">
      <Avatar name="Ana Puig" status="online" />
      <Avatar name="Marc Vila" status="away" />
      <Avatar name="Noor Haddad" status="offline" statusLabel="Back on Monday" />
    </Stack>
  )
}
