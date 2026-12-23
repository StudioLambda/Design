import { Box, Field, TagInput } from '@studiolambda/design'

export function TagInputPreview() {
  return (
    <Box size="small">
      <Field label="Topics" name="topics">
        <TagInput defaultValue={['Design', 'Type']} />
      </Field>
    </Box>
  )
}
