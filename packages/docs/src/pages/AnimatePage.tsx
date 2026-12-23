import { type AnimateProps } from '@studiolambda/design'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Animate.
 */
export function AnimatePage() {
  return (
    <>
      <PropList<AnimateProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'li'",
            initial: "'div'",
            text: 'Element to render. Use li inside a list.',
          },
        }}
      />
    </>
  )
}
