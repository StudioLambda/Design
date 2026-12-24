import { type PaginationProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Pagination.
 */
export function PaginationPage() {
  return (
    <>
      <Example name="PaginationSlots" title="Steady controls">
        Past seven pages there are always seven slots, so next stays under the pointer while you
        move through the pages. Give each pagination on a page its own name.
      </Example>
      <Example name="PaginationNarrow" title="In a narrow space">
        The numbers give way to the position, between previous and next.
      </Example>
      <Example name="PaginationSize" title="Sizes">
        Use <code>small</code> below a table in a card.
      </Example>
      <PropList<PaginationProps, 'nav'>
        element="nav"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'Small is 32px high, for a filter or a card, medium 44px and large 52px. On a touch screen a small one stays at 44px.',
          },
          page: { type: 'number', text: 'The current page. The first one is 1.' },
          total: { type: 'number', text: 'How many pages there are.' },
          href: {
            type: '`${string}{page}${string}`',
            text: 'Address of any page, with {page} where its number goes. A pattern without it is a type error.',
          },
        }}
      />
    </>
  )
}
