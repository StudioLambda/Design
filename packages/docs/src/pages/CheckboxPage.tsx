import { type CheckboxProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Checkbox.
 */
export function CheckboxPage() {
  return (
    <>
      <Example name="CheckboxAction" title="Saving at once">
        For a list where each check counts by itself. In a form, leave the action out and send them
        together.
      </Example>
      <Example name="CheckboxIndeterminate" title="Partly checked">
        For a checkbox that stands for several others. It changes the look and not the submitted
        value.
      </Example>
      <Example name="CheckboxSize" title="Sizes">
        Use <code>small</code> in a dense list. On a touch screen its row keeps its height.
      </Example>
      <PropList<CheckboxProps, 'input'>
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
          indeterminate: {
            type: 'boolean',
            initial: 'false',
            text: 'Shows a dash in place of the check. A press clears it in the browser, so update it then.',
          },
        }}
      />
    </>
  )
}
