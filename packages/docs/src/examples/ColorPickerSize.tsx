import { Box, ColorPicker, Stack } from '@studiolambda/design'

export function ColorPickerSize() {
  return (
    <Box size="small">
      <Stack>
        <ColorPicker size="small" aria-label="Small" defaultValue="#2f6fed" />
        <ColorPicker size="medium" aria-label="Medium" defaultValue="#2f6fed" />
        <ColorPicker size="large" aria-label="Large" defaultValue="#2f6fed" />
      </Stack>
    </Box>
  )
}
