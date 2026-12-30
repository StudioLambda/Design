import { Box, CodeInput } from '@studiolambda/design'

export function CodeInputPreview() {
  return (
    <Box size="small">
      <CodeInput aria-label="Code" defaultValue="4172" />
    </Box>
  )
}
