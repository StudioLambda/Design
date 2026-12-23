import { type GridItemProps, type GridProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Grid.
 */
export function GridPage() {
  return (
    <>
      <Example name="GridResponsive" title="By the room there is">
        Set how many columns there are at each width. Put a child in a GridItem to give it several
        of them.
      </Example>
      <Example name="GridRatio" title="Two parts">
        A ratio splits the space in two. Start with one column, so that the parts stack in a narrow
        space. A sticky item stays in view while the other one scrolls.
      </Example>
      <Example name="GridRows" title="Pictures that touch">
        A GridItem can take several rows as well as columns, and without a gap the pictures form one
        surface.
      </Example>
      <PropList<GridProps, 'div'>
        element="div"
        items={{
          as: {
            type: "'div' | 'section' | 'ul' | 'ol'",
            initial: "'div'",
            text: 'Element to render.',
          },
          columns: {
            type: "Responsive<1 to 6 | '1:2' | '2:1' | '2:3' | '3:2' | 'small' | 'medium' | 'large'>",
            initial: "'medium'",
            text: 'How many columns, in what ratio, or as many as fit of at least 10, 16 or 22rem.',
          },
          gap: {
            type: "Responsive<Space | 'none'>",
            initial: "'medium'",
            text: 'Space between the items, from tiny to section in the space tokens, or none.',
          },
        }}
      />
      <PropList<GridItemProps, 'div'>
        title="GridItem"
        element="div"
        items={{
          as: {
            type: "'div' | 'section' | 'article' | 'li'",
            initial: "'div'",
            text: 'Element to render.',
          },
          span: {
            type: "Responsive<1 to 6 | 'full'>",
            initial: '1',
            text: 'How many columns it takes. Never more than the grid has.',
          },
          rowSpan: {
            type: 'Responsive<1 to 6>',
            initial: '1',
            text: 'How many rows it takes.',
          },
          sticky: {
            type: 'boolean',
            initial: 'false',
            text: 'Keeps it in view while a taller item beside it scrolls.',
          },
        }}
      />
    </>
  )
}
