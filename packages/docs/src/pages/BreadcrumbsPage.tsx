import { type BreadcrumbsProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Breadcrumbs.
 */
export function BreadcrumbsPage() {
  return (
    <>
      <Example name="BreadcrumbsNarrow" title="In a narrow space">
        The steps between the first page and the parent become an ellipsis. Each of them can still
        be reached from the parent page.
      </Example>
      <PropList<BreadcrumbsProps, 'nav'>
        element="nav"
        items={{
          items: {
            type: '{ label: ReactNode, href?: string }[]',
            text: 'The path, from the first page to the current one. The last item is the current page and is not a link. Any other item without an address is plain text.',
          },
        }}
      />
    </>
  )
}
