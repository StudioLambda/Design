import { Bell } from 'lucide-react'
import { Button, Indicator, Stack } from '@studiolambda/design'

export function IndicatorPreview() {
  return (
    <Stack direction="row" gap="large" justify="center">
      <Indicator count={3} label="3 unread notifications">
        <Button variant="soft" label="Notifications" icon={<Bell size={18} />} />
      </Indicator>
      <Indicator count={128} label="128 unread messages">
        <Button>Inbox</Button>
      </Indicator>
      <Indicator label="Update available">
        <Button>Settings</Button>
      </Indicator>
    </Stack>
  )
}
