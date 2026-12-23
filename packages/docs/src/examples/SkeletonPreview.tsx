import { Box, Skeleton, Stack, Text } from '@studiolambda/design'

export function SkeletonPreview() {
  return (
    <Box size="small">
      <Stack>
        <Box ratio="video">
          <Skeleton shape="block" />
        </Box>
        <Text>
          <Skeleton />
          <Skeleton style={{ width: '60%' }} />
        </Text>
      </Stack>
    </Box>
  )
}
