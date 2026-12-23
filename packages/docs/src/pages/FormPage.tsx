import { type FormProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Form.
 */
export function FormPage() {
  return (
    <>
      <Example name="FormFailure" title="A failure that belongs to no field">
        Return it under a name that no field has, and show it yourself. The form still keeps what
        was typed.
      </Example>
      <PropList<FormProps, 'form'>
        element="form"
        items={{
          errors: {
            type: 'Readonly<Record<string, ReactNode>>',
            initial: 'no errors',
            text: 'What the last submit got wrong, by the name of the field. With at least one, the form keeps what was typed and focuses the first invalid control.',
          },
        }}
      />
    </>
  )
}
