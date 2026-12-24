import { type BadgeProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Badge.
 */
export function BadgePage() {
  return (
    <>
      <Example name="BadgeWithHeading" title="Beside a heading">
        Put it after the heading and not inside, so it stays out of the outline.
      </Example>
      <Example name="BadgeSize" title="Sizes">
        Use <code>small</code> in a table or beside small text, and <code>large</code> beside a
        large title.
      </Example>
      <PropList<BadgeProps, 'span'>
        element="span"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large it is, to match the text beside it.',
          },
          variant: {
            type: "'soft' | 'solid' | 'warning' | 'danger'",
            initial: "'soft'",
            text: 'Use solid for the ones that stand out in a set, and warning or danger for a state that needs care or has failed.',
          },
        }}
      />
    </>
  )
}
