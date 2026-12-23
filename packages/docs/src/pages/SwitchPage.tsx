import { type SwitchProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Switch.
 */
export function SwitchPage() {
  return (
    <>
      <Example name="SwitchHint" title="With a hint">
        The hint is read after the label.
      </Example>
      <Example name="SwitchField" title="In a field">
        A Field gives the switch its name and its error. Leave out the label of the field, because
        the switch has its own.
      </Example>
      <PropList<SwitchProps, 'input'>
        element="input"
        items={{
          hint: {
            type: 'ReactNode',
            initial: 'none',
            text: 'What the setting does, below the label.',
          },
        }}
      />
    </>
  )
}
