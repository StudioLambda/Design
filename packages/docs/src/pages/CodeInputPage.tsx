import { type CodeInputProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of CodeInput.
 */
export function CodeInputPage() {
  return (
    <>
      <Example name="CodeInputField" title="In a form">
        It is one native input, so typing, deleting and pasting work as they do anywhere. Paste{' '}
        <code>123 456</code> to see the space go. A form with an incomplete code is not sent.
      </Example>
      <Example name="CodeInputLength" title="Any length">
        The boxes share the width of the parent. Use <code>characters</code> for a code with letters
        in it.
      </Example>
      <PropList<CodeInputProps, 'input'>
        element="input"
        items={{
          length: {
            type: 'number',
            initial: '6',
            text: 'How many characters the code has, and so how many boxes there are.',
          },
          characters: {
            type: "'digits' | 'any'",
            initial: "'digits'",
            text: 'What the code is made of: digits, or any letter and digit. The rest is left out as it is typed or pasted.',
          },
        }}
      />
    </>
  )
}
