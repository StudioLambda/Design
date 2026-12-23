import { Avatar, Badge, Item, Stack } from '@studiolambda/design'

export function ItemPreview() {
  return (
    <Stack as="ul" gap="tiny" style={{ width: 320 }}>
      <Item
        as="li"
        media={<Avatar name="Ana Puig" src="/portrait.svg" aria-hidden />}
        title="Ana Puig"
        description="ana@example.com"
        actions={<Badge>Owner</Badge>}
      />
      <Item
        as="li"
        media={<Avatar name="Marc Vila" aria-hidden />}
        title="Marc Vila"
        description="marc@example.com"
      />
    </Stack>
  )
}
