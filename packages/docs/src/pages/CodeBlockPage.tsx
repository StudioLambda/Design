import { type CodeBlockProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of CodeBlock.
 */
export function CodeBlockPage() {
  return (
    <>
      <Example name="CodeBlockHighlighted" title="Highlighted">
        Pass the elements that your highlighter makes. The button copies their text, so keep the
        line breaks as characters.
      </Example>
      <PropList<CodeBlockProps, 'figure'>
        element="figure"
        items={{
          label: { type: 'string', text: 'What the code is, such as the name of its file.' },
          children: {
            type: 'ReactNode',
            text: 'The code, as text or as the elements of a highlighter.',
          },
          copyLabel: { type: 'string', initial: "'Copy'", text: 'Name of the button.' },
          copiedLabel: {
            type: 'string',
            initial: "'Copied'",
            text: 'What it says once the code is copied.',
          },
          failedLabel: {
            type: 'string',
            initial: "'Select the code to copy it'",
            text: 'What it says when the browser does not allow it.',
          },
        }}
      />
    </>
  )
}
