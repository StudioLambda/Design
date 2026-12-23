import { type NumberFieldProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of NumberField.
 */
export function NumberFieldPage() {
  return (
    <>
      <Example name="NumberFieldStep" title="Steps">
        A button that is held keeps going. With a mouse, dragging the label to either side changes
        the number too.
      </Example>
      <PropList<NumberFieldProps, 'input'>
        element="input"
        items={{
          value: {
            type: 'number | null',
            initial: 'none',
            text: 'The number, when the caller keeps it, or null when there is none.',
          },
          defaultValue: {
            type: 'number | null',
            initial: 'null',
            text: 'The first number, when the component keeps it.',
          },
          onChange: {
            type: '(value: number | null) => void',
            initial: 'none',
            text: 'Called with the new number, or null while what is typed is not one.',
          },
          step: {
            type: 'number',
            initial: '1',
            text: 'How far each press goes, and which numbers are valid.',
          },
          increaseLabel: {
            type: 'string',
            initial: "'Increase'",
            text: 'Accessible name of the button that adds.',
          },
          decreaseLabel: {
            type: 'string',
            initial: "'Decrease'",
            text: 'Accessible name of the button that takes away.',
          },
        }}
      />
    </>
  )
}
