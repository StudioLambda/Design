import { type IndicatorProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Indicator.
 */
export function IndicatorPage() {
  return (
    <>
      <Example name="IndicatorCount" title="A number">
        Pass the count as it is: zero hides the mark, and above 99 it shows <code>+99</code>. Screen
        readers read the label right after the element, so write the exact number there. A change is
        not announced.
      </Example>
      <Example name="IndicatorDot" title="A plain dot">
        Leave the count out when the number does not matter, or pass <code>true</code> and{' '}
        <code>false</code> to show and hide the dot.
      </Example>
      <Example name="IndicatorIcon" title="An icon">
        It sits on any component, such as an avatar, and its circle grows with it.
      </Example>
      <Example name="IndicatorPlacement" title="Corners">
        The start and the end follow the direction of the text.
      </Example>
      <Example name="IndicatorText" title="On text">
        Around plain text, such as the label of a tab, the mark sits after the last letter. For a
        number that takes its own place in the line, use Badge.
      </Example>
      <PropList<IndicatorProps, 'span'>
        element="span"
        items={{
          label: {
            type: 'string',
            text: 'What the mark means, for screen readers. Include the exact number.',
          },
          count: {
            type: 'number | boolean',
            initial: 'true, which is a plain dot',
            text: 'The number inside the mark. With false, zero or less there is no mark.',
          },
          icon: {
            type: 'ReactNode',
            initial: 'none',
            text: 'Icon in place of the number, such as a lock. Draw it in currentColor. count still shows and hides it.',
          },
          placement: {
            type: "'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'",
            initial: "'top-end'",
            text: 'Corner of the element that the mark is on.',
          },
        }}
      />
    </>
  )
}
