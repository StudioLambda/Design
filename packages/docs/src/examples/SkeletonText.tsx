import { Heading, Skeleton, Stack, Text } from '@studiolambda/design'

export function SkeletonText() {
  return (
    <Stack direction="row" gap="large">
      <Stack gap="tiny" style={{ width: 200 }}>
        <Heading level={3}>Lambda Query</Heading>
        <Text size="small" tone="soft">
          Data for any framework.
        </Text>
      </Stack>
      <Stack gap="tiny" style={{ width: 200 }} aria-hidden="true">
        <Heading level={3}>
          <Skeleton style={{ width: '60%' }} />
        </Heading>
        <Text size="small" tone="soft">
          <Skeleton style={{ width: '85%' }} />
        </Text>
      </Stack>
    </Stack>
  )
}
