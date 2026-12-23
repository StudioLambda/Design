import { Box, Field, FileUpload } from '@studiolambda/design'

export function FileUploadPreview() {
  return (
    <Box size="small">
      <Field label="Photos" name="photos">
        <FileUpload accept="image/*" multiple />
      </Field>
    </Box>
  )
}
