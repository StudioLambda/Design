import { ColorPicker, Field } from '@studiolambda/design'

export function ColorPickerPreview() {
  return (
    <Field label="Accent" name="accent" style={{ width: 320 }}>
      <ColorPicker defaultValue="#2f6fed" />
    </Field>
  )
}
