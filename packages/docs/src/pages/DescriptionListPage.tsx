import { type DescriptionListProps, type DescriptionItemProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of DescriptionList and its part.
 */
export function DescriptionListPage() {
  return (
    <>
      <Example name="DescriptionListStats" title="Numbers at a glance">
        The same list, with large values side by side. A Trend after a number says how it changed.
      </Example>
      <PropList<DescriptionListProps, 'dl'>
        element="dl"
        items={{
          variant: {
            type: "'rows' | 'stats'",
            initial: "'rows'",
            text: 'The details of one thing, or a few large numbers.',
          },
        }}
      />
      <PropList<DescriptionItemProps, 'div'>
        title="DescriptionItem"
        element="div"
        items={{
          term: { type: 'ReactNode', text: 'What the value is.' },
          children: {
            type: 'ReactNode',
            text: 'The value: a text, a Badge, or a number and its Trend.',
          },
        }}
      />
    </>
  )
}
