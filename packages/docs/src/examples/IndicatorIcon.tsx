import { Lock } from 'lucide-react'
import { Avatar, Indicator, Stack } from '@studiolambda/design'

export function IndicatorIcon() {
  return (
    <Stack direction="row" gap="large" align="center">
      <Indicator icon={<Lock />} label="Private">
        <Avatar name="Ana Puig" src="/portrait.svg" size="large" />
      </Indicator>
      <Indicator icon={<Lock />} label="Private">
        <Avatar name="Marc Vila" status="online" />
      </Indicator>
      <Indicator icon={<Lock />} label="Private">
        <Avatar name="Noor Haddad" size="small" />
      </Indicator>
    </Stack>
  )
}
