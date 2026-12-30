import { Link, Separator, Stack } from '@studiolambda/design'

export function SeparatorVertical() {
  return (
    <Stack direction="row">
      <Link variant="standalone" href="#blog">
        Writing
      </Link>
      <Separator orientation="vertical" />
      <Link variant="standalone" href="#photos">
        Photos
      </Link>
    </Stack>
  )
}
