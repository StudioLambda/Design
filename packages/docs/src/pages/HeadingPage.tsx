import { type HeadingProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Heading.
 */
export function HeadingPage() {
  return (
    <>
      <Example name="HeadingSizes" title="Level and size">
        The level is the place in the outline of the page. Each one has a size already, so set{' '}
        <code>size</code> only when the design asks for a different one.
      </Example>
      <PropList<HeadingProps, 'h1'>
        element="h1"
        items={{
          level: {
            type: '1 | 2 | 3 | 4 | 5 | 6',
            text: 'Place in the outline, which chooses the element.',
          },
          size: {
            type: "'display' | 'title' | 'heading' | 'subhead' | 'body'",
            initial: 'the size of the level',
            text: 'Visual size. Use display for the first words of a landing page.',
          },
        }}
      />
    </>
  )
}
