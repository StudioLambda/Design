import { Box, Field, Select } from '@studiolambda/design'

export function SelectPreview() {
  return (
    <Box size="small">
      <Field label="Language">
        <Select>
          <option value="ca">Català</option>
          <option value="en">English</option>
          <option value="es">Español</option>
        </Select>
      </Field>
    </Box>
  )
}
