import { Field, FileUpload } from '@studiolambda/design'

export function FileUploadPreview() {
  return (
    <Field label="Photos" name="photos" style={{ width: 320 }}>
      <FileUpload accept="image/*" multiple />
    </Field>
  )
}
