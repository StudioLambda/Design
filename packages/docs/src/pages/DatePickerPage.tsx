import { type DatePickerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of DatePicker.
 */
export function DatePickerPage() {
  return (
    <>
      <Example name="DatePickerRange" title="A range">
        Pass a pair of dates, which can be empty. The first press in the calendar chooses one end
        and the second the other, in any order. The form gets both dates under one name.
      </Example>
      <Example name="DatePickerLimits" title="Limits">
        A press on the input opens the calendar, and the date can still be typed. The calendar stops
        at min and max. A date outside them can still be typed, and the browser reports it when the
        form is sent, so say the limits in the hint.
      </Example>
      <Example name="DatePickerLocale" title="Another language">
        The locale sets the names in the calendar and the first day of the week. The input is
        native, so its order of day, month and year follows the browser.
      </Example>
      <Example name="DatePickerSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<DatePickerProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          value: {
            type: 'string | readonly [string, string]',
            initial: 'none',
            text: 'The date as YYYY-MM-DD, or both ends of a range, when the caller keeps it. An empty text when there is none.',
          },
          defaultValue: {
            type: 'string | readonly [string, string]',
            initial: 'none',
            text: 'The value at first, when the component keeps its own. A pair makes it a range.',
          },
          onChange: {
            type: '(value: string | readonly [string, string]) => void',
            initial: 'none',
            text: 'Called with the date as YYYY-MM-DD, or with both, and not with an event.',
          },
          min: { type: 'string', initial: 'none', text: 'The first date allowed, as YYYY-MM-DD.' },
          max: { type: 'string', initial: 'none', text: 'The last date allowed, as YYYY-MM-DD.' },
          locale: {
            type: 'string',
            initial: 'the language of the browser',
            text: 'Language of the calendar, and what sets its first day of the week.',
          },
          startLabel: {
            type: 'string',
            initial: "'From'",
            text: 'Accessible name of the input for the first date of a range.',
          },
          endLabel: {
            type: 'string',
            initial: "'To'",
            text: 'Accessible name of the input for the last date of a range.',
          },
          openLabel: {
            type: 'string',
            initial: "'Choose a date', or 'Choose the dates'",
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
