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
        The arrow and the text say the direction. There is no color, because up is not always good.
      </Example>
      <Example name="TrendIconPosition" title="The arrow first">
        The arrow comes after the text unless you say otherwise.
      </Example>
      <PropList<TrendProps, 'span'>
        element="span"
        items={{
          direction: { type: "'up' | 'down'", text: 'Which way the number went.' },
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
