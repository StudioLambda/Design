import { Box, Field, Slider } from '@studiolambda/design'

export function SliderRange() {
  return (
    <Box size="small">
      <Field label="Price" name="price">
        <Slider
          max={500}
          step={20}
          defaultValue={[80, 260]}
          format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        />
      </Field>
    </Box>
  )
}
