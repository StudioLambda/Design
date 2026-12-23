'use client'

import { Field, FileUpload, type FileUploadOptions } from '@studiolambda/design'

// Stands in for a request. Every third file fails the first time.
let count = 0

async function upload(_file: File, { signal, onProgress }: FileUploadOptions) {
  count += 1

  const isFailing = count % 3 === 0

  for (let step = 1; step <= 20; step += 1) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    signal.throwIfAborted()
    onProgress(step / 20)

    if (isFailing && step === 12) {
      throw new Error('The connection was lost')
    }
  }
}

export function FileUploadAction() {
  return (
    <Field label="Attachments" hint="Up to 5 MB each" style={{ width: 400, maxWidth: '100%' }}>
      <FileUpload action={upload} maxSize={5_000_000} multiple />
    </Field>
  )
}
