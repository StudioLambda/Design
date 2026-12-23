import { Box, Field, NumberField } from '@studiolambda/design'

export function NumberFieldStep() {
  return (
    <Box size="small">
      <Field label="Weight" hint="In kilograms, in steps of half" name="weight">
        <NumberField min={0} step={0.5} defaultValue={2.5} />
      </Field>
    </Box>
  )
}
