import { Box, DatePicker, Field } from '@studiolambda/design'

export function DatePickerLocale() {
  return (
    <Box size="small">
      <Field label="Data" name="data">
        <DatePicker
          locale="ca"
          openLabel="Tria una data"
          previousLabel="Mes anterior"
          nextLabel="Mes següent"
        />
      </Field>
    </Box>
  )
}
