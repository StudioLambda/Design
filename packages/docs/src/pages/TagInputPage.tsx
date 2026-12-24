import { type TagInputProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of TagInput.
 */
export function TagInputPage() {
  return (
    <>
      <Example name="TagInputSuggestions" title="Suggestions">
        What was typed goes first in the list, so Enter always adds it, and the arrows reach the
        suggestions. A list with commas or lines can be pasted.
      </Example>
      <Example name="TagInputSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<TagInputProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          value: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'The tags, when the caller keeps them.',
          },
          defaultValue: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'The tags at first, when the component keeps them.',
          },
          onChange: {
            type: '(value: readonly string[]) => void',
            initial: 'none',
            text: 'Called with all the tags when one is added or removed.',
          },
          suggestions: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'Tags to offer while someone types. Others can be typed too.',
          },
          removeLabel: {
            type: 'string',
            initial: "'Remove'",
            text: 'Accessible name of the button that removes a tag, before the tag.',
          },
          suggestionsLabel: {
            type: 'string',
            initial: "'Suggestions'",
            text: 'Names the list of suggestions, and goes before their number.',
          },
        }}
      />
    </>
  )
}
