import { type ScrollAreaProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of ScrollArea.
 */
export function ScrollAreaPage() {
  return (
    <>
      <Example name="ScrollAreaRow" title="Sideways">
        It fades on the side that has more. Turn wrapping off in a Stack inside it.
      </Example>
      <PropList<ScrollAreaProps, 'div'>
        element="div"
        items={{
          label: {
            type: 'string',
            text: 'Name for screen readers, because the focus can go to it.',
          },
          direction: {
            type: "'column' | 'row'",
            initial: "'column'",
            text: 'Direction it scrolls in.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: 'the height of its parent',
            text: 'The height it scrolls from: 15, 20 or 30rem.',
          },
        }}
      />
    </>
  )
}
