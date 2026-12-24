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
      <Example name="SelectSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<SelectProps, 'select'>
        element="select"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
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
