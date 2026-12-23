import { Box, Textarea } from '@studiolambda/design'

export function TextareaRows() {
  return (
    <Box size="small">
      <Textarea rows={1} aria-label="Reply" placeholder="Write a reply" />
    </Box>
  )
}
