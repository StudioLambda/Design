import { Stack, Text } from '@studiolambda/design'

export function TextSizes() {
  return (
    <Stack>
      <Text>Body is for reading, at 17 pixels.</Text>
      <Text size="small">Small is for dates and supporting text.</Text>
      <Text size="caption">Caption is for notes.</Text>
    </Stack>
  )
}
