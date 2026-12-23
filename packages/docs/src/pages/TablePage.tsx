import { type TableProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Table.
 */
export function TablePage() {
  return (
    <>
      <Example name="TableScroll" title="Scrolling">
        The header row stays in view. The table takes focus, so the arrow keys scroll it. It is at
        most 80% as tall as the window, and max-height changes that.
      </Example>
      <Example name="TableSorting" title="Sorting">
        Set aria-sort on the header, and put a link or a button inside it. The table shows the
        direction, and sorting the rows is up to you. On a column that can be sorted and is not, set
        it to none.
      </Example>
      <PropList<TableProps, 'div'>
        element="div"
        items={{
          caption: {
            type: 'ReactNode',
            text: 'What the table shows. It also names the area that scrolls.',
          },
        }}
      />
    </>
  )
}
