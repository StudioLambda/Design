import { type TimelineProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Timeline.
 */
export function TimelinePage() {
  return (
    <>
      <Example name="TimelineHorizontal" title="From side to side">
        The markers stay on one line whatever the length of the texts. When the events do not fit it
        scrolls, also with the arrow keys, so it needs a name.
      </Example>
      <Example name="TimelineMarkers" title="With markers">
        Each event is an Item. Its media is the marker, an icon or a small Avatar, and without one
        it has a dot.
      </Example>
      <PropList<TimelineProps, 'ol'>
        element="ol"
        items={{
          orientation: {
            type: "'vertical' | 'horizontal'",
            initial: "'vertical'",
            text: 'Which way time goes.',
          },
        }}
      />
    </>
  )
}
