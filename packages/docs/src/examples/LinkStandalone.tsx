import { Link, Stack } from '@studiolambda/design'

export function LinkStandalone() {
  return (
    <Stack direction="row" gap="large">
      <Link variant="standalone" href="https://docs.lambda-studio.com/query/getting-started/">
        Documentation
      </Link>
      <Link variant="standalone" href="https://github.com/StudioLambda/Query">
        GitHub
      </Link>
    </Stack>
  )
}
