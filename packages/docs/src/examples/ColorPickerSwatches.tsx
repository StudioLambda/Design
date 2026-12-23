import { Box, ColorPicker, Field } from '@studiolambda/design'

const swatches = ['#2f6fed', '#0f9d76', '#e2a400', '#e5484d', '#8e4ec6', '#111111']

export function ColorPickerSwatches() {
  return (
    <Box size="small">
      <Field label="Label color" name="color">
        <ColorPicker defaultValue="#0f9d76" swatches={swatches} />
      </Field>
    </Box>
  )
}
