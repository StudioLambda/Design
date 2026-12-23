import { type SpinnerProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Spinner.
 */
export function SpinnerPage() {
  return (
    <>
      <Example name="SpinnerSize" title="Size and color">
        It follows the text around it. To change either, set <code>font-size</code> or{' '}
        <code>color</code> on the spinner or its parent.
      </Example>
      <Example name="SpinnerLabel" title="With a label">
        Give it a label when no text says what is under way. The label is not shown, and screen
        readers announce it when the spinner appears. Use a spinner for an action. For content that
        is loading, use a placeholder of the same size, so nothing moves when it arrives.
      </Example>
      <PropList<SpinnerProps, 'span'>
        element="span"
        items={{
          label: {
            type: 'string',
            initial: 'none, which hides it from screen readers',
            text: 'What is under way, for screen readers.',
          },
        }}
      />
    </>
  )
}
