import { Button } from '@studiolambda/design'

export function ButtonWithIcon() {
  return (
    <Button>
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d="M9 3.5v11M3.5 9h11" />
      </svg>
      New project
    </Button>
  )
}
