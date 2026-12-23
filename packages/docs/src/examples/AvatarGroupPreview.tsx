import { Avatar, AvatarGroup } from '@studiolambda/design'

export function AvatarGroupPreview() {
  return (
    <AvatarGroup max={4} aria-label="Reviewers">
      <Avatar name="Ana Puig" src="/portrait.svg" />
      <Avatar name="Marc Vila" />
      <Avatar name="Noor Haddad" />
      <Avatar name="Pol Riera" />
      <Avatar name="Júlia Camps" />
      <Avatar name="Teo Marsh" />
      <Avatar name="Iris Kwan" />
    </AvatarGroup>
  )
}
