import { LocalTime, Text } from '@studiolambda/design'

export function LocalTimeKnown() {
  return (
    <Text>
      Doors open on{' '}
      <LocalTime value="2026-12-23T18:30:00Z" locale="en-GB" timeZone="Europe/Madrid" />
    </Text>
  )
}
