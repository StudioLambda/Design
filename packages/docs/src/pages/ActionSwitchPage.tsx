import { type ActionSwitchProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of ActionSwitch.
 */
export function ActionSwitchPage() {
  return (
    <>
      <Example name="ActionSwitchFailure" title="When it fails">
        Catch the failure, leave checked as it was, and say what happened. The switch goes back by
        itself. A rejection that is not caught reaches the nearest error boundary.
      </Example>
      <PropList<ActionSwitchProps, 'input'>
        element="input"
        items={{
          checked: {
            type: 'boolean',
            text: 'The saved value. The switch goes back to it if the action settles without a new one.',
          },
          action: {
            type: '(checked: boolean) => void | Promise<void>',
            text: 'Saves the new value in a transition, and has to lead to a new checked. Otherwise the switch goes back. Presses made while it saves run afterwards, in order. It can be a Server Function.',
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
