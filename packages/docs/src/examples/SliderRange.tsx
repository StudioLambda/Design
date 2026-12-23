import { Field, RangeSlider } from '@studiolambda/design'

export function SliderRange() {
  return (
    <Field label="Price" name="price" style={{ width: 320, maxWidth: '100%' }}>
      <RangeSlider
        max={500}
        step={20}
        defaultValue={[80, 260]}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
      />
    </Field>
  )
}
