import { type LocalTimeProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of LocalTime.
 */
export function LocalTimePage() {
  return (
    <>
      <Example name="LocalTimeKnown" title="When you know the visitor">
        Only the browser knows the language and the time zone of the visitor, so the server leaves
        space for the date. Give both, and the server sends the finished text.
      </Example>
      <Example name="LocalTimeFormat" title="Format">
        Choose the parts to show with the options of <code>Intl.DateTimeFormat</code>. Their order
        follows the language.
      </Example>
      <PropList<LocalTimeProps, 'time'>
        element="time"
        items={{
          value: {
            type: 'Date | number | string',
            text: 'The moment to show. Give a string its offset, such as Z.',
          },
          locale: {
            type: 'string',
            initial: 'that of the visitor',
            text: 'Language and region to write the date in, such as en-GB.',
          },
          timeZone: {
            type: 'string',
            initial: 'that of the visitor',
            text: 'Name of the time zone, such as Europe/Madrid.',
          },
          format: {
            type: "Omit<Intl.DateTimeFormatOptions, 'timeZone'>",
            initial: 'a medium date and a short time',
            text: 'Which parts of the date to show.',
          },
          fallback: {
            type: 'ReactNode',
            initial: 'empty space about as wide as the date',
            text: 'What the server sends when it cannot know the text.',
          },
        }}
      />
    </>
  )
}
