import { Field, TagInput } from '@studiolambda/design'

export function TagInputPreview() {
  return (
    <Field label="Topics" name="topics" style={{ width: 320 }}>
      <TagInput defaultValue={['Design', 'Type']} />
    </Field>
  )
}
