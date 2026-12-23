import { type AnimatedNumberProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of AnimatedNumber.
 */
export function AnimatedNumberPage() {
  return (
    <>
      <Example name="AnimatedNumberFormat" title="A price">
        Write the number in any way that Intl.NumberFormat knows. Only the digits that change move.
      </Example>
      <PropList<AnimatedNumberProps, 'span'>
        element="span"
        items={{
          value: {
            type: 'number',
            text: 'The number to show. It rolls up when it rises, and down when it falls.',
          },
          format: {
            type: 'Intl.NumberFormatOptions',
            initial: 'a plain number',
            text: 'How to write it.',
          },
          locale: {
            type: 'string',
            initial: "'en'",
            text: 'Language of the number. The server cannot know the one of the visitor.',
          },
        }}
      />
    </>
  )
}
