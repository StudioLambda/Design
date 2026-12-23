import { type TableOfContentsProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of TableOfContents.
 */
export function TableOfContentsPage() {
  return (
    <>
      <Example name="TableOfContentsFloating" title="In a floating bar">
        Put the list in a Popover, and the button that opens it in a Header at the bottom. The list
        follows the article while it is closed, and onChange tells the button which heading to show.
      </Example>
      <PropList<TableOfContentsProps, 'nav'>
        element="nav"
        items={{
          headings: {
            type: 'readonly { id: string, text: string, depth: number }[]',
            text: 'The headings of the article in order, with the id and the level that each has in the page.',
          },
          label: {
            type: 'string',
            initial: "'Contents'",
            text: 'Name of the navigation for screen readers.',
          },
          article: {
            type: 'string',
            initial: 'none, which shows no bar',
            text: 'The id of the element that holds the article. A bar shows how much of it has been read, in browsers with scroll-driven animations.',
          },
          onChange: {
            type: '(heading: TableOfContentsHeading | undefined) => void',
            initial: 'nothing',
            text: 'Called when the reader gets to another heading. Above the first one there is none.',
          },
        }}
      />
    </>
  )
}
