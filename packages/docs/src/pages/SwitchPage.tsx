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
        A switch is always valid and has its own label and hint, so it goes without a Field.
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
