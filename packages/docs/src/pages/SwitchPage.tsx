import { type SwitchProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Switch.
 */
export function SwitchPage() {
  return (
    <>
      <Example name="SwitchAction" title="Saving at once">
        With an action the switch moves right away, shows a spinner on its thumb, and ignores
        presses until the promise settles.
      </Example>
      <Example name="SwitchFailure" title="When it fails">
        Catch the failure, leave checked as it was, and say what happened. The switch goes back by
        itself. A rejection that is not caught reaches the nearest error boundary.
      </Example>
      <Example name="SwitchHint" title="With a hint">
        The hint is read after the label.
      </Example>
      <Example name="SwitchField" title="In a field">
        A Field gives the switch its name and its error. Leave out the label of the field, because
        the switch has its own.
      </Example>
      <Example name="SwitchSize" title="Sizes">
        Use <code>small</code> in a dense list. On a touch screen its row keeps its height.
      </Example>
      <PropList<SwitchProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large the control and its label are. On a touch screen the row of a small one stays at 44px.',
          },
          action: {
            type: '(checked: boolean) => Promise<void>',
            initial: 'none',
            text: 'Saves the new value at once, in a transition. It ignores presses until the promise settles. With checked, it has to lead to a new one. It can be a Server Function.',
          },
          hint: {
            type: 'ReactNode',
            initial: 'none',
            text: 'What the setting does, below the label.',
          },
        }}
      />
    </>
  )
}
