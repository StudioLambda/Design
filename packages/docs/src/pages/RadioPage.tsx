import { type RadioProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Radio.
 */
export function RadioPage() {
  return (
    <>
      <Example name="RadioGroupPreview" title="In a group">
        Radios with the same name are one choice. Put them in a RadioGroup, so that a screen reader
        says what the choice is about.
      </Example>
      <Example name="RadioSize" title="Sizes">
        Use <code>small</code> in a dense list. On a touch screen its row keeps its height.
      </Example>
      <PropList<RadioProps, 'input'>
        element="input"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large the control and its label are. On a touch screen the row of a small one stays at 44px.',
          },
        }}
      />
    </>
  )
}
