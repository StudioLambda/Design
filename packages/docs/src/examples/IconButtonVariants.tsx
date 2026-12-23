import { IconButton, Stack } from '@studiolambda/design'

function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M9 3.5v11M3.5 9h11" />
    </svg>
  )
}

export function IconButtonVariants() {
  return (
    <Stack direction="row" gap="small">
      <IconButton label="Add photo" icon={<PlusIcon />} />
      <IconButton variant="soft" label="Add photo" icon={<PlusIcon />} />
      <IconButton variant="solid" label="Add photo" icon={<PlusIcon />} />
    </Stack>
  )
}
