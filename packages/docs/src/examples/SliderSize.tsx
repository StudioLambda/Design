import { Box, Slider, Stack } from '@studiolambda/design'

export function SliderSize() {
  return (
    <Box size="small">
      <Stack>
        <Slider size="small" aria-label="Small" defaultValue={40} />
        <Slider size="medium" aria-label="Medium" defaultValue={40} />
        <Slider size="large" aria-label="Large" defaultValue={40} />
      </Stack>
    </Box>
  )
}
