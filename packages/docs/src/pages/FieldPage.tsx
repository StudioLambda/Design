import { type FieldProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Field.
 */
export function FieldPage() {
  return (
    <>
      <Example name="FieldError" title="With an error">
        Say what is wrong and how to put it right. The error is announced when it appears, and read
        with the control.
      </Example>
      <Example name="FieldChoice" title="A control with its own label">
        Leave out the label of the field when the control already has one.
      </Example>
      <PropList<FieldProps, 'div'>
        element="div"
        items={{
          label: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Names the control. Leave it out when the control has a label of its own.',
          },
          hint: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Help that is always there, read after the label.',
          },
          error: {
            type: 'ReactNode',
            initial: 'the error of the Form for name',
            text: 'What is wrong. It marks the control as invalid.',
          },
          name: {
            type: 'string',
            initial: 'none',
            text: 'Name of the control in the submitted data, and of its error in the Form.',
          },
          required: {
            type: 'boolean',
            initial: 'not required',
            text: 'Makes the control required and marks the label with an asterisk.',
          },
        }}
      />
    </>
  )
}
