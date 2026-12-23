import { type StackProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Stack.
 */
export function StackPage() {
  return (
    <>
      <Example name="StackRow" title="In a row">
        A row wraps when it runs out of room, so it needs no breakpoint.
      </Example>
      <Example name="StackList" title="As a list">
        Render a <code>ul</code> or an <code>ol</code> when the children are items of a list. The
        markers and the indent go away.
      </Example>
      <PropList<StackProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'section' | 'ul' | 'ol'",
            initial: "'div'",
            text: 'Element to render.',
          },
          direction: {
            type: "'column' | 'row'",
            initial: "'column'",
            text: 'Direction the children flow in.',
          },
          gap: {
            type: "'tiny' | 'small' | 'medium' | 'large' | 'huge' | 'section'",
            initial: "'medium'",
            text: 'Space between the children, from the space tokens.',
          },
          align: {
            type: "'start' | 'center' | 'end' | 'baseline' | 'stretch'",
            initial: 'stretch in a column, center in a row',
            text: 'Position across the direction.',
          },
          justify: {
            type: "'start' | 'center' | 'end' | 'between'",
            initial: "'start'",
            text: 'Position along the direction.',
          },
        }}
      />
    </>
  )
}
