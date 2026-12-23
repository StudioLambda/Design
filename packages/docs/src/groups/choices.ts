import { ActionSwitchPage } from 'docs:pages/ActionSwitchPage'
import { CheckboxPage } from 'docs:pages/CheckboxPage'
import { ColorPickerPage } from 'docs:pages/ColorPickerPage'
import { ComboboxPage } from 'docs:pages/ComboboxPage'
import { DatePickerPage } from 'docs:pages/DatePickerPage'
import { DateRangePickerPage } from 'docs:pages/DateRangePickerPage'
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
      environment: 'client',
      preview: 'SelectPreview',
      span: 2,
      Content: SelectPage,
    },
    {
      title: 'Combobox',
      path: '/components/combobox/',
      summary: 'Finds one option among many by typing.',
      environment: 'client',
      preview: 'ComboboxPreview',
      span: 2,
      Content: ComboboxPage,
    },
    {
      title: 'DatePicker',
      path: '/components/date-picker/',
      summary: 'A date to type or to pick from a calendar.',
      environment: 'client',
      preview: 'DatePickerPreview',
      span: 2,
      Content: DatePickerPage,
    },
    {
      title: 'DateRangePicker',
      path: '/components/date-range-picker/',
      summary: 'Two dates, in one calendar.',
      environment: 'client',
      preview: 'DateRangePickerPreview',
      span: 2,
      Content: DateRangePickerPage,
    },
    {
      title: 'Slider',
      path: '/components/slider/',
      summary: 'A number, or a range, on a track.',
      environment: 'client',
      preview: 'SliderPreview',
      span: 2,
      Content: SliderPage,
    },
    {
      title: 'ColorPicker',
      path: '/components/color-picker/',
      summary: 'A color, typed or picked from an area.',
      environment: 'client',
      preview: 'ColorPickerPreview',
      span: 2,
      Content: ColorPickerPage,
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
      title: 'RadioGroup',
      path: '/components/radio-group/',
      summary: 'Names a choice between a few options.',
      environment: 'client',
      preview: 'RadioGroupPreview',
      span: 2,
      Content: RadioGroupPage,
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
      title: 'ActionSwitch',
      path: '/components/action-switch/',
      summary: 'A switch that saves at once.',
      environment: 'client',
      preview: 'ActionSwitchPreview',
      span: 2,
      Content: ActionSwitchPage,
    },
    {
      title: 'SegmentedControl',
      path: '/components/segmented-control/',
      summary: 'Picks one of a few options.',
      environment: 'client',
      preview: 'SegmentedControlPreview',
      span: 2,
      Content: SegmentedControlPage,
    },
  ],
}
