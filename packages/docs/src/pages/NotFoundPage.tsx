import { Heading, Link, Stack, Text } from '@studiolambda/design'

/**
 * Renders the page for an address that does not exist.
 */
export function NotFoundPage() {
  return (
    <Stack gap="small" align="start">
      <Heading level={1}>Not found</Heading>
      <Text tone="soft">This page does not exist, or it has moved.</Text>
      <Link variant="standalone" href="/components/">
        See every component
      </Link>
    </Stack>
  )
}
