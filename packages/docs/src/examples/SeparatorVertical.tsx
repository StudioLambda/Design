import { Link, Separator, Stack } from '@studiolambda/design'

export function SeparatorVertical() {
  return (
    <Stack direction="row">
      <Link variant="standalone" href="https://erik.cat/blog/">
        Writing
      </Link>
      <Separator orientation="vertical" />
      <Link variant="standalone" href="https://erik.cat/photos/">
        Photos
      </Link>
    </Stack>
  )
}
