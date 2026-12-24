import { type InputProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Input.
 */
export function InputPage() {
  return (
    <>
      <Example name="InputValidation" title="Native validation">
        The browser checks the type and the required state. The edge shows after the person leaves
        the control, and a form does not send until it is right.
      </Example>
      <Example name="InputIcon" title="An icon">
        It says what the input is for at a glance, but it is no label. A browser that can clear a
        search shows its button at the end.
      </Example>
      <Example name="InputSize" title="Sizes">
        Use <code>small</code> for a filter or in a card, and <code>large</code> for a page with one
        thing to fill in. Give what is in one row the same size.
      </Example>
      <PropList<InputProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          icon: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Icon at the start, such as a magnifier. Draw it in currentColor, 18px wide.',
          },
        }}
      />
    </>
  )
}
