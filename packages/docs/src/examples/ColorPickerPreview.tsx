import { Box, ColorPicker, Field } from '@studiolambda/design'

export function ColorPickerPreview() {
  return (
    <Box size="small">
      <Field label="Accent" name="accent">
        <ColorPicker defaultValue="#2f6fed" />
      </Field>
    </Box>
  )
}
