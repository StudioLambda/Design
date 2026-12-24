import { Avatar, Item, Stack } from '@studiolambda/design'

export function ItemSize() {
  return (
    <Stack gap="small">
      <Item
        size="small"
        media={<Avatar size="small" name="Ana Puig" aria-hidden />}
        title="Ana Puig"
        description="ana@example.com"
      />
      <Item
        size="medium"
        media={<Avatar size="medium" name="Marc Vila" aria-hidden />}
        title="Marc Vila"
        description="marc@example.com"
      />
      <Item
        size="large"
        media={<Avatar size="large" name="Laia Soler" aria-hidden />}
        title="Laia Soler"
        description="laia@example.com"
      />
    </Stack>
  )
}
