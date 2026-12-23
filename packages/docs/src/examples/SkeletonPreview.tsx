import { Skeleton, Stack, Text } from '@studiolambda/design'

export function SkeletonPreview() {
  return (
    <Stack style={{ width: 240 }}>
      <Skeleton shape="block" style={{ height: 120 }} />
      <Text>
        <Skeleton />
        <Skeleton style={{ width: '60%' }} />
      </Text>
    </Stack>
  )
}
