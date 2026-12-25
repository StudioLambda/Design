import { CheckboxPage } from 'docs:pages/CheckboxPage'
import { ColorPickerPage } from 'docs:pages/ColorPickerPage'
import { ComboboxPage } from 'docs:pages/ComboboxPage'
import { DatePickerPage } from 'docs:pages/DatePickerPage'
import { RadioGroupPage } from 'docs:pages/RadioGroupPage'
import { RadioPage } from 'docs:pages/RadioPage'
import { SegmentedControlPage } from 'docs:pages/SegmentedControlPage'
import { SelectPage } from 'docs:pages/SelectPage'
import { SliderPage } from 'docs:pages/SliderPage'
import { SwitchPage } from 'docs:pages/SwitchPage'
import { type Group } from 'docs:catalogue'

export const choices: Group = {
  title: 'Choices',
  summary: 'Options to pick, and settings to turn on.',
  entries: [
    {
      title: 'Select',
      path: '/components/select/',
      summary: 'One choice from a closed list.',
      keywords: 'dropdown',
      environment: 'client',
      preview: 'SelectPreview',
      height: 75,
      Content: SelectPage,
    },
    {
      title: 'Combobox',
      path: '/components/combobox/',
      summary: 'Finds one option among many by typing.',
      keywords: 'autocomplete typeahead',
      environment: 'client',
      preview: 'ComboboxPreview',
      height: 75,
      Content: ComboboxPage,
    },
    {
      title: 'DatePicker',
      path: '/components/date-picker/',
      summary: 'A date, or a range of them, to type or to pick from a calendar.',
      keywords: 'calendar',
      environment: 'client',
      preview: 'DatePickerPreview',
      height: 75,
      Content: DatePickerPage,
    },
    {
      title: 'Slider',
      path: '/components/slider/',
      summary: 'A number, or a range, on a track.',
      keywords: 'range',
      environment: 'client',
      preview: 'SliderPreview',
      height: 75,
      Content: SliderPage,
    },
    {
      title: 'ColorPicker',
      path: '/components/color-picker/',
      summary: 'A color, typed or picked from an area.',
      environment: 'client',
      preview: 'ColorPickerPreview',
      height: 75,
      Content: ColorPickerPage,
    },
    {
      title: 'Checkbox',
      path: '/components/checkbox/',
      summary: 'Yes or no, or several of many.',
      environment: 'client',
      preview: 'CheckboxPreview',
      Content: CheckboxPage,
    },
    {
      title: 'Radio',
      path: '/components/radio/',
      summary: 'One option of a choice.',
      keywords: 'option',
      environment: 'server',
      preview: 'RadioPreview',
      height: 88,
      Content: RadioPage,
    },
    {
      title: 'RadioGroup',
      path: '/components/radio-group/',
      summary: 'Names a choice between a few options.',
      environment: 'client',
      preview: 'RadioGroupPreview',
      height: 155,
      Content: RadioGroupPage,
    },
    {
      title: 'Switch',
      path: '/components/switch/',
      summary: 'Turns a setting on or off, and can save it at once.',
      keywords: 'toggle',
      environment: 'client',
      preview: 'SwitchPreview',
      Content: SwitchPage,
    },
    {
      title: 'SegmentedControl',
      path: '/components/segmented-control/',
      summary: 'Picks one of a few options.',
      keywords: 'toggle group',
      environment: 'client',
      preview: 'SegmentedControlPreview',
      Content: SegmentedControlPage,
    },
  ],
}
