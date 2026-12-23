import { ActionSwitchPage } from 'docs:pages/ActionSwitchPage'
import { CheckboxPage } from 'docs:pages/CheckboxPage'
import { FieldPage } from 'docs:pages/FieldPage'
import { FormPage } from 'docs:pages/FormPage'
import { InputPage } from 'docs:pages/InputPage'
import { RadioPage } from 'docs:pages/RadioPage'
import { RadioGroupPage } from 'docs:pages/RadioGroupPage'
import { SelectPage } from 'docs:pages/SelectPage'
import { SubmitButtonPage } from 'docs:pages/SubmitButtonPage'
import { SwitchPage } from 'docs:pages/SwitchPage'
import { TextareaPage } from 'docs:pages/TextareaPage'
import { type Group } from 'docs:catalogue'

export const forms: Group = {
  title: 'Forms',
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
      span: 4,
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
      span: 4,
      Content: TextareaPage,
    },
    {
      title: 'Select',
      path: '/components/select/',
      summary: 'One choice from a closed list.',
      environment: 'client',
      preview: 'SelectPreview',
      span: 2,
      Content: SelectPage,
    },
    {
      title: 'Checkbox',
      path: '/components/checkbox/',
      summary: 'Yes or no, or several of many.',
      environment: 'client',
      preview: 'CheckboxPreview',
      span: 2,
      Content: CheckboxPage,
    },
    {
      title: 'Radio',
      path: '/components/radio/',
      summary: 'One option of a choice.',
      environment: 'server',
      preview: 'RadioPreview',
      span: 2,
      Content: RadioPage,
    },
    {
      title: 'Switch',
      path: '/components/switch/',
      summary: 'Turns a setting on or off.',
      environment: 'client',
      preview: 'SwitchPreview',
      span: 2,
      Content: SwitchPage,
    },
    {
      title: 'RadioGroup',
      path: '/components/radio-group/',
      summary: 'Names a choice between a few options.',
      environment: 'client',
      preview: 'RadioGroupPreview',
      span: 4,
      Content: RadioGroupPage,
    },
    {
      title: 'ActionSwitch',
      path: '/components/action-switch/',
      summary: 'A switch that saves at once.',
      environment: 'client',
      preview: 'ActionSwitchPreview',
      span: 2,
      Content: ActionSwitchPage,
    },
  ],
}
