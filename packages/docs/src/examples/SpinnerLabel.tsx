import { Spinner, Stack, Text } from '@studiolambda/design'

export function SpinnerLabel() {
  return (
    <Stack direction="row" gap="small">
      <Text>Photographs.zip</Text>
      <Spinner label="Uploading Photographs.zip" />
    </Stack>
  )
}
