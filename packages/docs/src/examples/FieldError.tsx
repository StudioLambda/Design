import { Box, Field, Input } from '@studiolambda/design'

export function FieldError() {
  return (
    <Box size="small">
      <Field
        label="Username"
        hint="Letters and numbers only."
        error="This username is taken. Try another one."
        required>
        <Input defaultValue="ada" />
      </Field>
    </Box>
  )
}
