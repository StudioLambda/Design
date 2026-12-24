import { type TrendProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Trend.
 */
export function TrendPage() {
  return (
    <>
      <Example name="TrendInTable" title="In a table">
        Up is green and down is red. The arrow says the direction as well, for whoever does not tell
        the two colors apart.
      </Example>
      <Example name="TrendTone" title="Another color">
        Up is not always good. Set the tone when costs go down or refunds go up, and use ink for no
        color.
      </Example>
      <Example name="TrendIconPosition" title="The arrow first">
        The arrow comes after the text unless you say otherwise.
      </Example>
      <PropList<TrendProps, 'span'>
        element="span"
        items={{
          direction: { type: "'up' | 'down'", text: 'Which way the number went.' },
          tone: {
            type: "'success' | 'warning' | 'danger' | 'ink' | 'soft'",
            initial: 'success when up, danger when down',
            text: 'Its color. With ink it has none, and is as the text around it.',
          },
          directionLabel: {
            type: 'string',
            initial: 'Up or Down',
            text: 'The direction in words, for screen readers.',
          },
          iconPosition: {
            type: "'start' | 'end'",
            initial: "'end'",
            text: 'Which side of the text the arrow is on.',
          },
        }}
      />
    </>
  )
}
