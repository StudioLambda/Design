import { Box, Field, TagInput } from '@studiolambda/design'

const languages = ['Catalan', 'English', 'French', 'Galician', 'Italian', 'Portuguese', 'Spanish']

export function TagInputSuggestions() {
  return (
    <Box size="small">
      <Field label="Languages" name="languages">
        <TagInput suggestions={languages} placeholder="Add a language" />
      </Field>
    </Box>
  )
}
