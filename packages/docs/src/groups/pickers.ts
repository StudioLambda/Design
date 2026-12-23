import { ComboboxPage } from 'docs:pages/ComboboxPage'
import { CommandPalettePage } from 'docs:pages/CommandPalettePage'
import { DatePickerPage } from 'docs:pages/DatePickerPage'
import { type Group } from 'docs:catalogue'

export const pickers: Group = {
  title: 'Pickers',
  entries: [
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
      title: 'CommandPalette',
      path: '/components/command-palette/',
      summary: 'Searches everything the app can do.',
      environment: 'client',
      preview: 'CommandPalettePreview',
      span: 2,
      Content: CommandPalettePage,
    },
  ],
}
