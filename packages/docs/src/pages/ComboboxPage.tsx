import { type ComboboxProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Combobox.
 */
export function ComboboxPage() {
  return (
    <>
      <Example name="ComboboxSearch" title="Search elsewhere">
        With a search action the options come from somewhere else, such as a server. The old list
        stays until the new one arrives, and a late answer to an earlier text is dropped.
      </Example>
      <Example name="ComboboxControlled" title="Controlled">
        Pass value and onChange to keep the value yourself. Both use the value of the option, and an
        empty text when nothing is chosen. To keep it in the form, pass defaultValue or nothing.
      </Example>
      <Example name="ComboboxSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<ComboboxProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          options: {
            type: 'readonly { value: string; label: string }[]',
            initial: 'none',
            text: 'What there is to choose from. Typing filters it without regard to case and accents. With a search action it shows before anything is typed.',
          },
          searchAction: {
            type: '(query: string) => Promise<readonly ComboboxOption[]>',
            initial: 'none',
            text: 'Finds the options for a text, in place of filtering. It runs in a transition with each change, and can be a Server Function.',
          },
          value: {
            type: 'string',
            initial: 'none',
            text: 'The value of the chosen option, when the caller keeps it. An empty text when there is none.',
          },
          defaultValue: {
            type: 'string',
            initial: 'none',
            text: 'The value at first, when the component keeps its own.',
          },
          onChange: {
            type: '(value: string) => void',
            initial: 'none',
            text: 'Called with the value of the option, and not with an event.',
          },
          resultsLabel: {
            type: 'string',
            initial: "'Results'",
            text: 'Names the list for screen readers, and announces how many options it has.',
          },
          emptyLabel: {
            type: 'string',
            initial: "'No results'",
            text: 'Shown and announced when nothing matches.',
          },
        }}
      />
    </>
  )
}
