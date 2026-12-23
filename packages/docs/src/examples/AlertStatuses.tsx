import { Alert, Box, Stack } from '@studiolambda/design'

export function AlertStatuses() {
  return (
    <Box size="medium">
      <Stack gap="small">
        <Alert>The office is closed on Monday.</Alert>
        <Alert status="success">Your address is confirmed.</Alert>
        <Alert status="warning">You are close to the limit of your plan.</Alert>
        <Alert status="error">The last payment did not go through.</Alert>
      </Stack>
    </Box>
  )
}
