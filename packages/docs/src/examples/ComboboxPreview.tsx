import { Combobox, Field } from '@studiolambda/design'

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
    <Field label="Town" name="town" style={{ width: 320 }}>
      <Combobox options={towns} placeholder="Search towns" />
    </Field>
  )
}
