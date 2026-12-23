import { Spinner, Stack, Text } from '@studiolambda/design'

export function SpinnerPreview() {
  return (
    <Stack direction="row" gap="small">
      <Spinner />
      <Text>Sending the message</Text>
    </Stack>
  )
}
