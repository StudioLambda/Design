import { type RadioGroupProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of RadioGroup.
 */
export function RadioGroupPage() {
  return (
    <>
      <Example name="RadioGroupField" title="In a field">
        The field gives the group its label, hint and error, so leave out the legend. Each radio
        keeps its own name and required.
      </Example>
      <PropList<RadioGroupProps, 'fieldset'>
        element="fieldset"
        items={{
          legend: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Names the choice. Leave it out inside a Field with a label.',
          },
        }}
      />
    </>
  )
}
