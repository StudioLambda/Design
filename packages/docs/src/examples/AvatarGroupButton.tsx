import { Avatar, AvatarGroup, Button } from '@studiolambda/design'

export function AvatarGroupButton() {
  return (
    <Button variant="bare">
      <AvatarGroup size="small" max={2}>
        <Avatar name="Ana Puig" src="/portrait.svg" />
        <Avatar name="Marc Vila" />
        <Avatar name="Noor Haddad" />
        <Avatar name="Pol Riera" />
      </AvatarGroup>
      Everyone here
    </Button>
  )
}
