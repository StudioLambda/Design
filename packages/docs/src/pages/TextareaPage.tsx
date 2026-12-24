import { type TextareaProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Textarea.
 */
export function TextareaPage() {
  return (
    <>
      <Example name="TextareaRows" title="Starting height">
        It grows with its text, and never gets smaller than rows, which is 3 unless you set it. A
        browser that cannot do this scrolls instead.
      </Example>
      <Example name="TextareaSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<TextareaProps, 'textarea'>
        element="textarea"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large its text and the room around it are.',
          },
        }}
      />
    </>
  )
}
