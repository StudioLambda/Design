import { type TabProps, type TabsPanelProps, type TabsProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Tabs and its parts.
 */
export function TabsPage() {
  return (
    <>
      <Example name="TabsSlowPanel" title="A slow panel">
        The tab shows as selected at once. If its panel suspends, the one before it stays until the
        next is ready, and a spinner slides into the new tab. The two panels then move in the
        direction of the change. A hidden panel keeps its state, such as text typed into a field.
      </Example>
      <Example name="TabsOverflow" title="More than fit">
        The bar scrolls sideways and keeps the selected tab in view. A side with more tabs fades,
        with an arrow that goes there. The arrow keys skip a disabled tab.
      </Example>
      <PropList<TabsProps, 'div'>
        element="div"
        items={{
          value: {
            type: 'string',
            initial: 'none',
            text: 'The selected tab, when the caller keeps it. Tabs needs this or defaultValue.',
          },
          defaultValue: {
            type: 'string',
            initial: 'none',
            text: 'The tab selected at first, when the component keeps its own.',
          },
          onChange: {
            type: '(value: string) => void',
            initial: 'none',
            text: 'Called with the value of each tab that gets selected, and not with an event.',
          },
        }}
      />
      <PropList<TabProps, 'button'>
        title="Tab"
        element="button"
        items={{ value: { type: 'string', text: 'Ties the tab to the panel of the same value.' } }}
      />
      <PropList<TabsPanelProps, 'div'>
        title="TabsPanel"
        element="div"
        items={{ value: { type: 'string', text: 'Ties the panel to the tab of the same value.' } }}
      />
    </>
  )
}
