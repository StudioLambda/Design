import { type InlineEditProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of InlineEdit.
 */
export function InlineEditPage() {
  return (
    <>
      <Example name="InlineEditHeading" title="In a heading">
        It takes the font of what is around it. Enter and leaving the input save, and Escape does
        not.
      </Example>
      <PropList<InlineEditProps, 'input'>
        element="input"
        items={{
          label: { type: 'string', text: 'What the text is, for screen readers.' },
          value: { type: 'string', text: 'The saved text.' },
          action: {
            type: '(value: string) => Promise<void>',
            text: 'Saves the new text, which shows at once. It cannot be edited again meanwhile.',
          },
        }}
      />
    </>
  )
}
