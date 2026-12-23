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
      <PropList<TextareaProps, 'textarea'> element="textarea" items={{}} />
    </>
  )
}
