import { Field, Select } from '@studiolambda/design'

export function SelectRequired() {
  return (
    <Field label="Size" required style={{ width: 320 }}>
      <Select defaultValue="">
        <option value="" disabled>
          Choose a size
        </option>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
        <option value="large">Large</option>
      </Select>
    </Field>
  )
}
