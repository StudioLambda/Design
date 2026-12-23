import { Box, Field, Slider } from '@studiolambda/design'

export function SliderFormat() {
  return (
    <Box size="small">
      <Field label="Opacity" name="opacity">
        <Slider max={1} step={0.01} defaultValue={0.8} format={{ style: 'percent' }} />
      </Field>
    </Box>
  )
}
