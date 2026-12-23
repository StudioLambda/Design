import { type SelectProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Select.
 */
export function SelectPage() {
  return (
    <>
      <Example name="SelectAction" title="Saving at once">
        With an action, a spinner takes the place of the arrow until the promise settles.
      </Example>
      <Example name="SelectRequired" title="Asking for a choice">
        Start with an option that has an empty value. With required, the form is not sent until
        another one is chosen.
      </Example>
      <PropList<SelectProps, 'select'>
        element="select"
        items={{
          action: {
            type: '(value: string) => Promise<void>',
            initial: 'none',
            text: 'Saves the value of the chosen option at once, in a transition. No other can be chosen until the promise settles. It can be a Server Function.',
          },
        }}
      />
    </>
  )
}
