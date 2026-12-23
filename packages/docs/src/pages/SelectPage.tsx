import { type SelectProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Select.
 */
export function SelectPage() {
  return (
    <>
      <Example name="SelectRequired" title="Asking for a choice">
        Start with an option that has an empty value. With required, the form is not sent until
        another one is chosen.
      </Example>
      <PropList<SelectProps, 'select'> element="select" items={{}} />
    </>
  )
}
