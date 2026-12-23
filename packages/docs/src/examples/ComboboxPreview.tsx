import { Box, Combobox, Field } from '@studiolambda/design'

const towns = [
  { value: 'bcn', label: 'Barcelona' },
  { value: 'cad', label: 'Cadaqués' },
  { value: 'gir', label: 'Girona' },
  { value: 'lle', label: 'Lleida' },
  { value: 'mat', label: 'Mataró' },
  { value: 'sit', label: 'Sitges' },
  { value: 'tgn', label: 'Tarragona' },
  { value: 'vic', label: 'Vic' },
]

export function ComboboxPreview() {
  return (
    <Box size="small">
      <Field label="Town" name="town">
        <Combobox options={towns} placeholder="Search towns" />
      </Field>
    </Box>
  )
}
