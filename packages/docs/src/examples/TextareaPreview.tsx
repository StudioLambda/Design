import { Field, Textarea } from '@studiolambda/design'

export function TextareaPreview() {
  return (
    <Field label="Message" style={{ width: 320 }}>
      <Textarea />
    </Field>
  )
}
