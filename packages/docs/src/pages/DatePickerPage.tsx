import { type DatePickerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of DatePicker.
 */
export function DatePickerPage() {
  return (
    <>
      <Example name="DatePickerLimits" title="Limits">
        A press on the input opens the calendar, and the date can still be typed. The calendar stops
        at min and max. A date outside them can still be typed, and the browser reports it when the
        form is sent, so say the limits in the hint.
      </Example>
      <Example name="DatePickerLocale" title="Another language">
        The locale sets the names in the calendar and the first day of the week. The input is
        native, so its order of day, month and year follows the browser.
      </Example>
      <PropList<DatePickerProps, 'input'>
        element="input"
        items={{
          value: {
            type: 'string',
            initial: 'none',
            text: 'The date, as YYYY-MM-DD, when the caller keeps it. An empty text when there is none.',
          },
          defaultValue: {
            type: 'string',
            initial: 'none',
            text: 'The value at first, when the component keeps its own.',
          },
          onChange: {
            type: '(value: string) => void',
            initial: 'none',
            text: 'Called with the date as YYYY-MM-DD, and not with an event.',
          },
          min: { type: 'string', initial: 'none', text: 'The first date allowed, as YYYY-MM-DD.' },
          max: { type: 'string', initial: 'none', text: 'The last date allowed, as YYYY-MM-DD.' },
          locale: {
            type: 'string',
            initial: 'the language of the browser',
            text: 'Language of the calendar, and what sets its first day of the week.',
          },
          openLabel: {
            type: 'string',
            initial: "'Choose a date'",
            text: 'Accessible name of the button and of the calendar it opens.',
          },
          previousLabel: {
            type: 'string',
            initial: "'Previous month'",
            text: 'Accessible name of the button that goes back a month.',
          },
          nextLabel: {
            type: 'string',
            initial: "'Next month'",
            text: 'Accessible name of the button that goes forward a month.',
          },
        }}
      />
    </>
  )
}
