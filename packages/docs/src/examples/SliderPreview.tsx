import { Field, Slider } from '@studiolambda/design'

export function SliderPreview() {
  return (
    <Field label="Volume" name="volume" style={{ width: 320 }}>
      <Slider defaultValue={40} />
    </Field>
  )
}
