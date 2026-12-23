import { Card, Heading, Stack, Text } from '@studiolambda/design'

export function CardVariants() {
  return (
    <Stack gap="large">
      <Card>
        <Heading level={3}>Raised</Heading>
        <Text tone="soft">Lifts content off the page.</Text>
      </Card>
      <Card variant="flat">
        <Heading level={3}>Flat</Heading>
        <Text tone="soft">Groups content quietly.</Text>
      </Card>
    </Stack>
  )
}
