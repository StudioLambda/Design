import { Container, Link, Stack, Text } from '@studiolambda/design'

export function Footer() {
  return (
    <Container>
      <Stack direction="row" gap="medium" justify="between">
        <Text size="small" tone="soft">
          Carena is an invented company, for this example.
        </Text>
        <Stack direction="row" gap="large">
          <Link variant="standalone" href="mailto:hello@carena.example">
            hello@carena.example
          </Link>
          <Link variant="standalone" href="/sites/dashboard/full/">
            Our desk
          </Link>
        </Stack>
      </Stack>
    </Container>
  )
}
