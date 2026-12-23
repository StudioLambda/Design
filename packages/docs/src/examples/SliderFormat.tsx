import { Field, Slider } from '@studiolambda/design'

export function SliderFormat() {
  return (
    <Field label="Opacity" name="opacity" style={{ width: 320, maxWidth: '100%' }}>
      <Slider max={1} step={0.01} defaultValue={0.8} format={{ style: 'percent' }} />
    </Field>
  )
}
