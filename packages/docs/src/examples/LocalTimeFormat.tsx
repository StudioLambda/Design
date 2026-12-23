import { LocalTime, Stack, Text } from '@studiolambda/design'

export function LocalTimeFormat() {
  return (
    <Stack gap="small">
      <Text>
        <LocalTime value="2026-12-23T18:30:00Z" format={{ dateStyle: 'full' }} />
      </Text>
      <Text>
        <LocalTime value="2026-12-23T18:30:00Z" format={{ month: 'short', year: 'numeric' }} />
      </Text>
      <Text>
        <LocalTime value="2026-12-23T18:30:00Z" format={{ timeStyle: 'short' }} />
      </Text>
    </Stack>
  )
}
