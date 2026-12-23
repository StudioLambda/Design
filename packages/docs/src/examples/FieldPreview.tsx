import { Box, Field, Input } from '@studiolambda/design'

export function FieldPreview() {
  return (
    <Box size="small">
      <Field label="Email" hint="We only use it to sign you in.">
        <Input type="email" autoComplete="email" />
      </Field>
    </Box>
  )
}
