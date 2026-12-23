import { Box, Field, Slider } from '@studiolambda/design'

export function SliderPreview() {
  return (
    <Box size="small">
      <Field label="Volume" name="volume">
        <Slider defaultValue={40} />
      </Field>
    </Box>
  )
}
