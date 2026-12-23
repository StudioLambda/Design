import { type KbdProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Kbd.
 */
export function KbdPage() {
  return (
    <>
      <Example name="KbdInTooltip" title="In a tooltip">
        It takes the size and the color of the text around it.
      </Example>
      <PropList<KbdProps, 'kbd'> element="kbd" items={{}} />
    </>
  )
}
