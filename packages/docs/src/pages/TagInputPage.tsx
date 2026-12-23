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
      <PropList<TagInputProps, 'input'>
        element="input"
        items={{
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
