import { Box, Select, Stack } from '@studiolambda/design'

export function SelectSize() {
  return (
    <Box size="small">
      <Stack>
        <Select size="small" aria-label="Small">
          <option>Català</option>
          <option>English</option>
        </Select>
        <Select size="medium" aria-label="Medium">
          <option>Català</option>
          <option>English</option>
        </Select>
        <Select size="large" aria-label="Large">
          <option>Català</option>
          <option>English</option>
        </Select>
      </Stack>
    </Box>
  )
}
