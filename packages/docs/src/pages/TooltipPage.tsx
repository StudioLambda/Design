import { type TooltipProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Tooltip.
 */
export function TooltipPage() {
  return (
    <>
      <Example name="TooltipUnavailable" title="On an unavailable control">
        A disabled button cannot take focus, so use aria-disabled. A tooltip never shows on touch:
        what people need to know has to be on the page as well.
      </Example>
      <PropList<TooltipProps, 'div'>
        element="div"
        items={{
          id: {
            type: 'string',
            text: 'Ties it to its control, which names this id in aria-describedby.',
          },
        }}
      />
    </>
  )
}
