import { Box, Button, Field, Input, Stack } from '@studiolambda/design'

export function BoxSize() {
  return (
    <Box size="small">
      <Stack>
        <Field label="Email">
          <Input type="email" />
        </Field>
        <Button variant="solid">Continue</Button>
      </Stack>
    </Box>
  )
}
