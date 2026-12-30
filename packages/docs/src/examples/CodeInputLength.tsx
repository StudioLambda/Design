import { Box, CodeInput, Stack } from '@studiolambda/design'

export function CodeInputLength() {
  return (
    <Box size="small">
      <Stack>
        <CodeInput length={4} aria-label="Door code" />
        <CodeInput length={8} characters="any" aria-label="Invite code" defaultValue="K7QP" />
      </Stack>
    </Box>
  )
}
