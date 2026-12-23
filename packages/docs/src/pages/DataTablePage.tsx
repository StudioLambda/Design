import { type DataTableProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of DataTable.
 */
export function DataTablePage() {
  return (
    <>
      <Example name="DataTableActions" title="Selection">
        The buttons take the place of the caption while rows are selected, so nothing moves. One
        action runs at a time, and the selection is cleared once it is done.
      </Example>
      <Example name="DataTableServer" title="Sorting on the server">
        With sortAction the rows stay until those in the new order arrive. Pass that order in sort
        with them.
      </Example>
      <PropList<DataTableProps, 'div'>
        element="div"
        items={{
          caption: {
            type: 'ReactNode',
            text: 'What the table shows. It also names the area that scrolls.',
          },
          columns: {
            type: 'readonly DataTableColumn[]',
            text: 'The columns: a key, a title, and whether each is numeric or sortable. The first one names each row.',
          },
          rows: {
            type: 'readonly DataTableRow[]',
            text: 'The rows: an id, the cells by the key of their column, and sortValues for cells that are not a text or a number.',
          },
          sort: {
            type: 'DataTableSort',
            initial: 'none',
            text: 'How the rows are sorted: at first, or as loaded with sortAction.',
          },
          sortAction: {
            type: '(sort: DataTableSort) => Promise<void>',
            initial: 'none',
            text: 'Loads the rows in another order, in place of sorting those that are here.',
          },
          selectable: {
            type: 'boolean',
            initial: 'true with bulkActions',
            text: 'Whether rows can be selected.',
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
          bulkActions: {
            type: 'readonly DataTableBulkAction[]',
            initial: 'none',
            text: 'What can be done with the selected rows: a label, and an action that gets their ids.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language that sorts the texts.' },
          emptyLabel: {
            type: 'ReactNode',
            initial: "'Nothing here yet'",
            text: 'Shown when there are no rows.',
          },
          selectAllLabel: {
            type: 'string',
            initial: "'Select all'",
            text: 'Accessible name of the checkbox in the header.',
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
    </>
  )
}
