import { Field, Select } from '@studiolambda/design'

export function SelectPreview() {
  return (
    <Field label="Language" style={{ width: 320 }}>
      <Select>
        <option value="ca">Català</option>
        <option value="en">English</option>
        <option value="es">Español</option>
      </Select>
    </Field>
  )
}
