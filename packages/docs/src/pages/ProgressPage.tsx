import { type ProgressProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Progress.
 */
export function ProgressPage() {
  return (
    <>
      <Example name="ProgressUnknown" title="Not known yet">
        Leave the value out, and it only says that something is under way.
      </Example>
      <Example name="ProgressRing" title="Ring">
        As large as the text around it. The toasts use it for what loads.
      </Example>
      <PropList<ProgressProps, 'span'>
        element="span"
        items={{
          label: {
            type: 'string',
            text: 'What is under way, for screen readers. It is not shown.',
          },
          value: {
            type: 'number',
            initial: 'none, for not known',
            text: 'How far it is, from 0 to 1.',
          },
          variant: {
            type: "'bar' | 'ring'",
            initial: "'bar'",
            text: 'As wide as its parent, or as large as the text around it.',
          },
        }}
      />
    </>
  )
}
