import { FieldPage } from 'docs:pages/FieldPage'
import { FileUploadPage } from 'docs:pages/FileUploadPage'
import { FormPage } from 'docs:pages/FormPage'
import { InlineEditPage } from 'docs:pages/InlineEditPage'
import { InputPage } from 'docs:pages/InputPage'
import { NumberFieldPage } from 'docs:pages/NumberFieldPage'
import { SubmitButtonPage } from 'docs:pages/SubmitButtonPage'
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
      span: 4,
      Content: FormPage,
    },
    {
      title: 'SubmitButton',
      path: '/components/submit-button/',
      summary: 'Sends the form around it.',
      environment: 'client',
      preview: 'SubmitButtonPreview',
      span: 2,
      Content: SubmitButtonPage,
    },
    {
      title: 'Field',
      path: '/components/field/',
      summary: 'A control with its label, hint and error.',
      environment: 'client',
      preview: 'FieldPreview',
      span: 2,
      Content: FieldPage,
    },
    {
      title: 'Input',
      path: '/components/input/',
      summary: 'One line of text.',
      environment: 'client',
      preview: 'InputPreview',
      span: 2,
      Content: InputPage,
    },
    {
      title: 'Textarea',
      path: '/components/textarea/',
      summary: 'Several lines of text.',
      environment: 'client',
      preview: 'TextareaPreview',
      span: 2,
      Content: TextareaPage,
    },
    {
      title: 'NumberField',
      path: '/components/number-field/',
      summary: 'A number with a button for each direction.',
      environment: 'client',
      preview: 'NumberFieldPreview',
      span: 2,
      Content: NumberFieldPage,
    },
    {
      title: 'TagInput',
      path: '/components/tag-input/',
      summary: 'Several short texts in one input.',
      environment: 'client',
      preview: 'TagInputPreview',
      span: 2,
      Content: TagInputPage,
    },
    {
      title: 'InlineEdit',
      path: '/components/inline-edit/',
      summary: 'A text to change where it is.',
      environment: 'client',
      preview: 'InlineEditPreview',
      span: 2,
      Content: InlineEditPage,
    },
    {
      title: 'FileUpload',
      path: '/components/file-upload/',
      summary: 'Files to drop or choose, with their progress.',
      environment: 'client',
      preview: 'FileUploadPreview',
      span: 6,
      Content: FileUploadPage,
    },
  ],
}
