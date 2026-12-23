import { type TextProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Text.
 */
export function TextPage() {
  return (
    <>
      <Example name="TextSizes" title="Size">
        Body is the default. The other two are for text that supports it.
      </Example>
      <Example name="TextInline" title="Inside a line">
        Render a <code>span</code> to change part of a line. A paragraph cannot hold another one.
      </Example>
      <PropList<TextProps, 'p'>
        element="p"
        items={{
          as: {
            type: "'p' | 'span' | 'div' | 'blockquote'",
            initial: "'p'",
            text: 'Element to render.',
          },
          size: {
            type: "'body' | 'small' | 'caption'",
            initial: "'body'",
            text: 'Visual size.',
          },
          tone: {
            type: "'ink' | 'soft'",
            initial: "'ink'",
            text: 'Strength of the ink. Use soft for what can be skipped.',
          },
        }}
      />
    </>
  )
}
