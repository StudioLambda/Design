import { Avatar, Indicator, Stack } from '@studiolambda/design'

function LockIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4 8h10v7H4zM6 8V5.5a3 3 0 0 1 6 0V8" />
    </svg>
  )
}

export function IndicatorIcon() {
  return (
    <Stack direction="row" gap="large" align="center">
      <Indicator icon={<LockIcon />} label="Private">
        <Avatar name="Ana Puig" src="/portrait.svg" size="large" />
      </Indicator>
      <Indicator icon={<LockIcon />} label="Private">
        <Avatar name="Marc Vila" status="online" />
      </Indicator>
      <Indicator icon={<LockIcon />} label="Private">
        <Avatar name="Noor Haddad" size="small" />
      </Indicator>
    </Stack>
  )
}
