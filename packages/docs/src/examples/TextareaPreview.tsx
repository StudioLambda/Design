import { Box, Field, Textarea } from '@studiolambda/design'

export function TextareaPreview() {
  return (
    <Box size="small">
      <Field label="Message">
        <Textarea />
      </Field>
    </Box>
  )
}
