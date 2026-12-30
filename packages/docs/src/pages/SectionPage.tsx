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
      <Example name="SectionCentered" title="In the center">
        For the first words of a landing page, and for its last ones. The actions go below the
        words. The children keep their own alignment.
      </Example>
      <Example name="SectionMedia" title="With a picture">
        For the page of a person, or of one thing. An icon gets a round fill, and with the words in
        the center both go above them.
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
          media: {
            type: 'ReactNode',
            initial: 'nothing',
            text: 'What goes before the words, such as a large Avatar or an icon.',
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
          titleSize: {
            type: "'display' | 'title' | 'heading' | 'subhead' | 'body'",
            initial: 'the size of the level',
            text: 'Visual size of the title. Use body inside a card.',
          },
          align: {
            type: "'start' | 'center'",
            initial: "'start'",
            text: 'Where the title, the description and the actions go.',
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
