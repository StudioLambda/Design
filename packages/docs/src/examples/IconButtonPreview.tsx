import { IconButton, Stack } from '@studiolambda/design'

function Icon({ path }: { readonly path: string }) {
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
      <path d={path} />
    </svg>
  )
}

export function IconButtonPreview() {
  return (
    <Stack direction="row" gap="small">
      <IconButton label="Previous" icon={<Icon path="M11 4 6 9l5 5" />} />
      <IconButton label="Next" icon={<Icon path="m7 4 5 5-5 5" />} />
      <IconButton label="Close" icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />} />
    </Stack>
  )
}
