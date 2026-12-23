import { type DateRangePickerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of DateRangePicker.
 */
export function DateRangePickerPage() {
  return (
    <>
      <Example name="DateRangePickerLimits" title="Limits">
        The calendar stops at min and max. The two ends can be pressed in any order, and a third
        press starts again.
      </Example>
      <PropList<DateRangePickerProps, 'div'>
        element="div"
        items={{
          value: {
            type: 'readonly [string, string]',
            initial: 'none',
            text: 'Both dates as YYYY-MM-DD, when the caller keeps them. Empty texts when there are none.',
          },
          defaultValue: {
            type: 'readonly [string, string]',
            initial: 'none',
            text: 'Both dates at first, when the component keeps them.',
          },
          onChange: {
            type: '(value: readonly [string, string]) => void',
            initial: 'none',
            text: 'Called with both dates each time one changes.',
          },
          name: {
            type: 'string',
            initial: 'the name of the Field',
            text: 'Name in the submitted data, which has it twice: the first date and the last.',
          },
          min: { type: 'string', initial: 'none', text: 'The first date allowed, as YYYY-MM-DD.' },
          max: { type: 'string', initial: 'none', text: 'The last date allowed, as YYYY-MM-DD.' },
          required: {
            type: 'boolean',
            initial: 'what the Field says',
            text: 'Whether the form needs both dates.',
          },
          disabled: { type: 'boolean', initial: 'false', text: 'Whether it cannot be used.' },
          locale: {
            type: 'string',
            initial: 'the language of the browser',
            text: 'Language of the calendar, and what sets its first day of the week.',
          },
          startLabel: {
            type: 'string',
            initial: "'From'",
            text: 'Accessible name of the input for the first date.',
          },
          endLabel: {
            type: 'string',
            initial: "'To'",
            text: 'Accessible name of the input for the last date.',
          },
          openLabel: {
            type: 'string',
            initial: "'Choose the dates'",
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
