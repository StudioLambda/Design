import { Button, IconButton, Indicator, Stack } from '@studiolambda/design'

function BellIcon() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4.5 7.5a4.5 4.5 0 0 1 9 0c0 3.5 1.5 5 1.5 5H3s1.5-1.5 1.5-5M7.5 15.5h3" />
    </svg>
  )
}

export function IndicatorPreview() {
  return (
    <Stack direction="row" gap="large" justify="center">
      <Indicator count={3} label="3 unread notifications">
        <IconButton variant="soft" label="Notifications" icon={<BellIcon />} />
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
