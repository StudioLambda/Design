import { DatePicker, Field } from '@studiolambda/design'

export function DatePickerLocale() {
  return (
    <Field label="Data" name="data" style={{ width: 320 }}>
      <DatePicker
        locale="ca"
        openLabel="Tria una data"
        previousLabel="Mes anterior"
        nextLabel="Mes següent"
      />
    </Field>
  )
}
