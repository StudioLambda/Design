import { CodeInputPage } from 'docs:pages/CodeInputPage'
import { FieldPage } from 'docs:pages/FieldPage'
import { FileUploadPage } from 'docs:pages/FileUploadPage'
import { FormPage } from 'docs:pages/FormPage'
import { InlineEditPage } from 'docs:pages/InlineEditPage'
import { InputPage } from 'docs:pages/InputPage'
import { NumberFieldPage } from 'docs:pages/NumberFieldPage'
import { TagInputPage } from 'docs:pages/TagInputPage'
import { TextareaPage } from 'docs:pages/TextareaPage'
import { type Group } from 'docs:catalogue'

export const forms: Group = {
  title: 'Forms',
  summary: 'Questions to answer in words, and how to send them.',
  entries: [
    {
      title: 'Form',
      path: '/components/form/',
      summary: 'Sends fields, and shows what went wrong.',
      environment: 'client',
      preview: 'FormPreview',
      height: 248,
      Content: FormPage,
    },
    {
      title: 'Field',
      path: '/components/field/',
      summary: 'A control with its label, hint and error.',
      environment: 'client',
      preview: 'FieldPreview',
      height: 97,
      Content: FieldPage,
    },
    {
      title: 'Input',
      path: '/components/input/',
      summary: 'One line of text.',
      keywords: 'text field',
      environment: 'client',
      preview: 'InputPreview',
      Content: InputPage,
    },
    {
      title: 'Textarea',
      path: '/components/textarea/',
      summary: 'Several lines of text.',
      environment: 'client',
      preview: 'TextareaPreview',
      height: 116,
      Content: TextareaPage,
    },
    {
      title: 'NumberField',
      path: '/components/number-field/',
      summary: 'A number with a button for each direction.',
      keywords: 'stepper quantity',
      environment: 'client',
      preview: 'NumberFieldPreview',
      height: 75,
      Content: NumberFieldPage,
    },
    {
      title: 'CodeInput',
      path: '/components/code-input/',
      summary: 'A short code, with a box for each character.',
      keywords: 'otp one-time password pin verification 2fa',
      environment: 'client',
      preview: 'CodeInputPreview',
      height: 56,
      Content: CodeInputPage,
    },
    {
      title: 'TagInput',
      path: '/components/tag-input/',
      summary: 'Several short texts in one input.',
      keywords: 'chips tokens',
      environment: 'client',
      preview: 'TagInputPreview',
      height: 75,
      Content: TagInputPage,
    },
    {
      title: 'InlineEdit',
      path: '/components/inline-edit/',
      summary: 'A text to change where it is.',
      keywords: 'editable',
      environment: 'client',
      preview: 'InlineEditPreview',
      Content: InlineEditPage,
    },
    {
      title: 'FileUpload',
      path: '/components/file-upload/',
      summary: 'Files to drop or choose, with their progress.',
      keywords: 'dropzone attachment',
      environment: 'client',
      preview: 'FileUploadPreview',
      height: 159,
      Content: FileUploadPage,
    },
  ],
}
