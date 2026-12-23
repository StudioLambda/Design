import { type SectionProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Section.
 */
export function SectionPage() {
  return (
    <>
      <Example name="SectionPage" title="As a page">
        With level 1 it is the page, and holds its sections. Put breadcrumbs above it in a Stack.
      </Example>
      <PropList<SectionProps, 'div'>
        element="div"
        items={{
          title: {
            type: 'ReactNode',
            text: 'Its heading, which also names it for screen readers.',
          },
          description: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'Says more in a line or two.',
          },
          actions: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What can be done here, at the end of the row of the title.',
          },
          level: {
            type: '1 | 2 | 3 | 4 | 5 | 6',
            initial: '2',
            text: 'Level of the title in the outline of the page.',
          },
          gap: {
            type: 'Responsive<Space>',
            initial: "'large'",
            text: 'Space between the title and each of the children.',
          },
        }}
      />
    </>
  )
}
