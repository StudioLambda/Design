import {
  type TableActionProps,
  type TableBarProps,
  type TableProps,
  type TableRowsProps,
  type TableSelectProps,
  type TableSortProps,
} from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Table and its parts.
 */
export function TablePage() {
  return (
    <>
      <Example name="TableScroll" title="Scrolling">
        The header row stays in view. The table takes focus, so the arrow keys scroll it. It is at
        most 80% as tall as the window, and max-height changes that.
      </Example>
      <Example name="TableSorting" title="Sorting">
        Pass the rows as data, and use TableSort for a header that sorts them and TableRows in place
        of the body. A page that sorts by its address can put a link in a header with aria-sort
        instead, and send no JavaScript.
      </Example>
      <Example name="TableServer" title="Sorting on the server">
        With sortAction the rows stay until those in the new order arrive. Pass that order in sort
        with them.
      </Example>
      <Example name="TableSelection" title="Selection">
        TableSelect selects a row, or all of them from the header. The bar takes the place of the
        caption while rows are selected, so nothing moves. One action runs at a time, and the
        selection is cleared once it is done.
      </Example>
      <Example name="TableSize" title="Small">
        For many rows to compare. Use <code>large</code> for a few that people read one by one.
      </Example>
      <Example name="TablePeople" title="People">
        A flush Item puts an Avatar or an icon beside the name of a row. The caption is hidden, for
        a table whose title is right above it.
      </Example>
      <PropList<TableProps, 'div'>
        title="Table"
        element="div"
        items={{
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How much room its rows have, and how large their text is.',
          },
          caption: {
            type: 'ReactNode',
            text: 'What the table shows. It also names the area that scrolls.',
          },
          hideCaption: {
            type: 'boolean',
            initial: 'false',
            text: 'Whether only screen readers get the caption, for a table whose title is right above it already.',
          },
          rows: {
            type: 'readonly TableRow[]',
            initial: 'none',
            text: 'The rows as data, which the parts need: an id, the native cells, and the sortValues that TableSort names.',
          },
          bar: {
            type: 'ReactNode',
            initial: 'none',
            text: 'A TableBar, for what can be done with the selected rows.',
          },
          sort: {
            type: 'TableOrder',
            initial: 'none',
            text: 'How the rows are sorted: at first, or as loaded with sortAction.',
          },
          sortAction: {
            type: '(sort: TableOrder) => Promise<void>',
            initial: 'none',
            text: 'Loads the rows in another order, in place of sorting those that are here. It can be a Server Function.',
          },
          selection: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'Ids of the selected rows, when the caller keeps them.',
          },
          defaultSelection: {
            type: 'readonly string[]',
            initial: 'none',
            text: 'Ids selected at first, when the component keeps them.',
          },
          onSelectionChange: {
            type: '(selection: readonly string[]) => void',
            initial: 'none',
            text: 'Called with the ids of all the selected rows.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language that sorts the texts.' },
        }}
      />
      <PropList<TableSortProps, 'th'>
        title="TableSort"
        element="th"
        items={{
          by: {
            type: 'string',
            text: 'The key in the sortValues of each row, and what sortAction gets.',
          },
        }}
      />
      <PropList<TableRowsProps, 'tbody'>
        title="TableRows"
        element="tbody"
        items={{
          empty: {
            type: 'ReactNode',
            initial: "'Nothing here yet'",
            text: 'Shown when there are no rows.',
          },
        }}
      />
      <PropList<TableSelectProps, 'td'>
        title="TableSelect"
        element="td"
        items={{
          label: {
            type: 'string',
            text: 'Name of the checkbox for screen readers: the name of the row, or what the one in the header does.',
          },
        }}
      />
      <PropList<TableBarProps>
        title="TableBar"
        items={{
          children: {
            type: 'ReactNode',
            initial: 'none',
            text: 'A TableAction for each thing to do with the selected rows.',
          },
          selectedLabel: {
            type: 'string',
            initial: "'Selected'",
            text: 'Goes before the number of selected rows.',
          },
          clearLabel: {
            type: 'string',
            initial: "'Clear the selection'",
            text: 'Accessible name of the button that clears the selection.',
          },
        }}
      />
      <PropList<TableActionProps, 'button'>
        title="TableAction"
        element="button"
        items={{
          action: {
            type: '(ids: readonly string[]) => Promise<void>',
            text: 'Gets the ids of the selected rows. It can be a Server Function.',
          },
          variant: {
            type: "'solid' | 'soft' | 'bare' | 'danger'",
            initial: "'bare'",
            text: 'Visual weight, as in Button. Use danger for what cannot be undone.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How large it looks, as in Button.',
          },
          command: {
            type: "'show-modal' | 'close' | 'request-close'",
            initial: 'none',
            text: 'What to do to the dialog named by commandFor once the action is done.',
          },
          commandFor: {
            type: 'string',
            initial: 'none',
            text: 'The id of the dialog that command acts on.',
          },
        }}
      />
    </>
  )
}
