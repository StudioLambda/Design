import { Box, Combobox, Stack } from '@studiolambda/design'

const towns = [
  { value: 'bcn', label: 'Barcelona' },
  { value: 'gir', label: 'Girona' },
  { value: 'vic', label: 'Vic' },
]

export function ComboboxSize() {
  return (
    <Box size="small">
      <Stack>
        <Combobox size="small" aria-label="Small" options={towns} placeholder="Small" />
        <Combobox size="medium" aria-label="Medium" options={towns} placeholder="Medium" />
        <Combobox size="large" aria-label="Large" options={towns} placeholder="Large" />
      </Stack>
    </Box>
  )
}
