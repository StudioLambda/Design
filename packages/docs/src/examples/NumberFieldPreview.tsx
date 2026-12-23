import { Box, Field, NumberField } from '@studiolambda/design'

export function NumberFieldPreview() {
  return (
    <Box size="small">
      <Field label="Guests" name="guests">
        <NumberField min={1} max={12} defaultValue={2} />
      </Field>
    </Box>
  )
}
