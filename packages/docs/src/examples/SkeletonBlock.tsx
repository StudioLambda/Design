import { Skeleton, Stack } from '@studiolambda/design'

export function SkeletonBlock() {
  return (
    <Stack direction="row">
      <Skeleton shape="block" style={{ width: 44, height: 44, borderRadius: '50%' }} />
      <Skeleton
        shape="block"
        style={{ width: 160, aspectRatio: '3 / 2', borderRadius: 'var(--eds-radius-photo)' }}
      />
    </Stack>
  )
}
