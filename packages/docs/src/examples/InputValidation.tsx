import { Box, Field, Input } from '@studiolambda/design'

export function InputValidation() {
  return (
    <Box size="small">
      <Field label="Website" hint="It starts with https://" required>
        <Input type="url" />
      </Field>
    </Box>
  )
}
