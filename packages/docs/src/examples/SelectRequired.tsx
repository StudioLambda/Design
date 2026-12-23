import { Box, Field, Select } from '@studiolambda/design'

export function SelectRequired() {
  return (
    <Box size="small">
      <Field label="Size" required>
        <Select defaultValue="">
          <option value="" disabled>
            Choose a size
          </option>
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </Select>
      </Field>
    </Box>
  )
}
