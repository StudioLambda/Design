import { Alert, Box } from '@studiolambda/design'

export function AlertPreview() {
  return (
    <Box size="medium">
      <Alert status="warning" title="Your trial ends tomorrow">
        Your projects stay, but nobody can edit them.
      </Alert>
    </Box>
  )
}
