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
      <PropList<BadgeProps, 'span'>
        element="span"
        items={{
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
