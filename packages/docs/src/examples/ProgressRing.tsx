import { Progress, Stack, Text } from '@studiolambda/design'

export function ProgressRing() {
  return (
    <Stack direction="row" align="center" gap="small">
      <Progress variant="ring" label="Uploading" value={0.7} />
      <Text>7 of 10 photos</Text>
    </Stack>
  )
}
