import { type MarqueeProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Marquee.
 */
export function MarqueePage() {
  return (
    <>
      <PropList<MarqueeProps, 'div'>
        element="div"
        items={{
          duration: {
            type: 'number',
            initial: '40',
            text: 'How many seconds it takes to go around once. More items need more time.',
          },
          pauseLabel: {
            type: 'string',
            initial: "'Pause'",
            text: 'Name of the button that stops it.',
          },
        }}
      />
    </>
  )
}
