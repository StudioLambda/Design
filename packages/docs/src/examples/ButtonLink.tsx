import { Button, Stack } from '@studiolambda/design'

export function ButtonLink() {
  return (
    <Stack direction="row" gap="small" justify="center">
      <Button variant="solid" href="/components/form/">
        Go to Form
      </Button>
      <Button href="/components/link/">Go to Link</Button>
    </Stack>
  )
}
