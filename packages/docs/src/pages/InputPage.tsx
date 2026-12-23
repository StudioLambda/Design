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
      <PropList<InputProps, 'input'> element="input" items={{}} />
    </>
  )
}
