import { type CheckboxProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Checkbox.
 */
export function CheckboxPage() {
  return (
    <>
      <Example name="CheckboxIndeterminate" title="Partly checked">
        For a checkbox that stands for several others. It changes the look and not the submitted
        value.
      </Example>
      <PropList<CheckboxProps, 'input'>
        element="input"
        items={{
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
