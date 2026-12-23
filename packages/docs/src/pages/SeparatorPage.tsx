import { type SeparatorProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Separator.
 */
export function SeparatorPage() {
  return (
    <>
      <Example name="SeparatorVertical" title="Vertical">
        It takes the height of the row it is in.
      </Example>
      <PropList<SeparatorProps, 'hr'>
        element="hr"
        items={{
          orientation: {
            type: "'horizontal' | 'vertical'",
            initial: "'horizontal'",
            text: 'Direction of the line.',
          },
        }}
      />
    </>
  )
}
