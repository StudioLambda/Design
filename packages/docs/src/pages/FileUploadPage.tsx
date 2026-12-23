import { type FileUploadProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of FileUpload.
 */
export function FileUploadPage() {
  return (
    <>
      <Example name="FileUploadAction" title="Uploading at once">
        With an action each file uploads as soon as it is there, with its own progress. Removing it
        cancels, and one that fails can be tried again. Here every third one fails.
      </Example>
      <PropList<FileUploadProps, 'input'>
        element="input"
        items={{
          action: {
            type: '(file: File, options: FileUploadOptions) => Promise<void>',
            initial: 'none',
            text: 'Uploads one file as soon as it is chosen. The options have a signal and onProgress. Without it, the files go with the form.',
          },
          onChange: {
            type: '(files: readonly File[]) => void',
            initial: 'none',
            text: 'Called with the accepted files when one is added or removed.',
          },
          maxSize: {
            type: 'number',
            initial: 'any size',
            text: 'The largest file accepted, in bytes.',
          },
          prompt: {
            type: 'ReactNode',
            initial: "'Drop files here, or choose them'",
            text: 'What the area says.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language of the sizes.' },
          removeLabel: {
            type: 'string',
            initial: "'Remove'",
            text: 'Accessible name of the button that removes a file, before its name.',
          },
          retryLabel: {
            type: 'string',
            initial: "'Try again'",
            text: 'Accessible name of the button that uploads again, before the name of the file.',
          },
          failedLabel: {
            type: 'string',
            initial: "'Not uploaded'",
            text: 'Said of a file whose upload was rejected.',
          },
          tooLargeLabel: {
            type: 'string',
            initial: "'Too large'",
            text: 'Said of a file over maxSize.',
          },
          wrongTypeLabel: {
            type: 'string',
            initial: "'This type is not accepted'",
            text: 'Said of a file that accept leaves out.',
          },
        }}
      />
    </>
  )
}
