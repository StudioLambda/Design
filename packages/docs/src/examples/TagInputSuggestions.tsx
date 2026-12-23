import { Field, TagInput } from '@studiolambda/design'

const languages = ['Catalan', 'English', 'French', 'Galician', 'Italian', 'Portuguese', 'Spanish']

export function TagInputSuggestions() {
  return (
    <Field label="Languages" name="languages" style={{ width: 320, maxWidth: '100%' }}>
      <TagInput suggestions={languages} placeholder="Add a language" />
    </Field>
  )
}
