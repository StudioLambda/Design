import { useId, type ComponentProps, type ReactNode } from 'react'
import { TableState } from 'design:components/TableState'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Table.module.css'

/**
 * A row of a Table, as data.
 *
 * @example
 * const row: TableRow = { id: 'a1', cells: <th scope="row">Invoice</th> }
 */
export interface TableRow {
  /**
   * Identifies the row in the selection. Unique in the table.
   *
   * @example
   * const row: TableRow = { id: 'a1', cells: <th scope="row">Invoice</th> }
   */
  readonly id: string

  /**
   * The native cells, one for each header. The one that names the row is
   * a `<th scope="row">`.
   *
   * @example
   * const cells = (
   *   <>
   *     <th scope="row">Invoice</th>
   *     <td data-numeric>€1,240</td>
   *   </>
   * )
   */
  readonly cells: ReactNode

  /**
   * What each TableSort sorts the row by, under the key that it names. A
   * row without one goes last. With `sortAction` they are not needed.
   *
   * @example
   * const row: TableRow = { id: 'a1', cells, sortValues: { name: 'Invoice', total: 1240 } }
   */
  readonly sortValues?: Readonly<Record<string, string | number | undefined>>
}

/**
 * How the rows of a Table are sorted.
 *
 * @example
 * const order: TableOrder = { by: 'size', direction: 'descending' }
 */
export interface TableOrder {
  /**
   * What they are sorted by, as in the TableSort of the column.
   *
   * @example
   * const order: TableOrder = { by: 'size', direction: 'descending' }
   */
  readonly by: string

  /**
   * Which end goes first, in the words of `aria-sort`.
   *
   * @example
   * const order: TableOrder = { by: 'size', direction: 'descending' }
   */
  readonly direction: 'ascending' | 'descending'
}

/**
 * Props that a Table needs for its parts: TableSort, TableSelect,
 * TableRows and TableBar.
 */
export interface TableDataProps {
  /**
   * The rows as data, for a TableRows in `children` to render. The parts
   * share an order and a selection through it. Leave it out for a table
   * that is only read, whose rows go in a native `<tbody>`.
   *
   * @example
   * const view = <Table caption="Files" rows={files}><TableRows /></Table>
   */
  readonly rows?: readonly TableRow[]

  /**
   * How `rows` are sorted. With `sortAction` it is the order that the
   * caller loaded, and without it the first one. Defaults to none.
   *
   * @example
   * const sort: TableOrder = { by: 'name', direction: 'ascending' }
   * const view = <Table caption="Files" rows={files} sort={sort}><TableRows /></Table>
   */
  readonly sort?: TableOrder

  /**
   * Loads the rows in another order, in place of sorting those that are
   * here, and accepts a Server Function. The rows stay until the new ones
   * arrive. Pass the new order in `sort` with them.
   *
   * @example
   * const view = <Table caption="Files" rows={files} sort={sort} sortAction={load}>{parts}</Table>
   */
  readonly sortAction?: (sort: TableOrder) => Promise<void>

  /**
   * Ids of the selected rows, when the caller keeps them. Those of rows
   * on another page stay in it.
   *
   * @example
   * const view = (
   *   <Table caption="Files" rows={files} selection={ids} onSelectionChange={setIds}>{parts}</Table>
   * )
   */
  readonly selection?: readonly string[]

  /**
   * Ids selected at first, when the component keeps them. Defaults to none.
   *
   * @example
   * const view = <Table caption="Files" rows={files} defaultSelection={['a1']}>{parts}</Table>
   */
  readonly defaultSelection?: readonly string[]

  /**
   * Called with the ids of all the selected rows when they change.
   *
   * @example
   * const view = <Table caption="Files" rows={files} onSelectionChange={setIds}>{parts}</Table>
   */
  readonly onSelectionChange?: (selection: readonly string[]) => void

  /**
   * Language that sorts the texts. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <Table caption="Fitxers" rows={files} locale="ca">{parts}</Table>
   */
  readonly locale?: string
}

/**
 * Props for the Table component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: TableProps = { caption: 'Planets', children: <tbody /> }
 * const view = <Table {...props} />
 */
export interface TableProps extends ComponentProps<'div'>, TableDataProps {
  /**
   * How much room its rows have, and how large their text is. Use `small`
   * for many rows to compare, with small buttons and badges in them. Defaults
   * to `medium`.
   *
   * @example
   * const view = <Table size="small" caption="Files">{rows}</Table>
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * What the table shows. It is the visible caption, and it also names
   * the area that scrolls.
   *
   * @example
   * const view = <Table caption="Planets">{rows}</Table>
   */
  readonly caption: ReactNode

  /**
   * Whether only screen readers get the caption, for a table whose title is
   * right above it already. Leave it out with a `bar`, which takes the place
   * of the caption. Defaults to `false`.
   *
   * @example
   * const view = <Table caption="Planets" hideCaption>{rows}</Table>
   */
  readonly hideCaption?: boolean

  /**
   * A TableBar, which takes the place of the caption while rows are
   * selected. The caption then stays in view with the header.
   *
   * @example
   * const bar = <TableBar><TableAction action={archive}>Archive</TableAction></TableBar>
   * const view = <Table caption="Files" rows={files} bar={bar}>{parts}</Table>
   */
  readonly bar?: ReactNode

  /**
   * The native `<thead>`, `<tbody>` and `<tfoot>`, or a TableRows in place
   * of the second. Give each header a `scope`. Three attributes change how
   * a cell looks:
   *
   * - `data-numeric` on a `<th>` or `<td>` aligns numbers to the end.
   * - `aria-sort` on a `<th>` shows the direction, as TableSort does. Set
   *   it to `none` on a column that can be sorted and is not.
   * - A link directly inside a `<th>` with `aria-sort` fills the header, for
   *   a page that sorts by its address.
   *
   * @example
   * const view = (
   *   <Table caption="Planets">
   *     <thead>
   *       <tr>
   *         <th scope="col" aria-sort="ascending">
   *           <a href="?sort=-name">Name</a>
   *         </th>
   *         <th scope="col" data-numeric>
   *           Diameter
   *         </th>
   *       </tr>
   *     </thead>
   *     <tbody>
   *       <tr>
   *         <th scope="row">Earth</th>
   *         <td data-numeric>12,756</td>
   *       </tr>
   *     </tbody>
   *   </Table>
   * )
   */
  readonly children?: ReactNode
}

/**
 * Renders a native table on a surface that scrolls when the table does
 * not fit. The surface takes focus, so the arrow keys scroll it.
 *
 * It is at most 80% as tall as the window, and the header row stays in
 * view while the rows move. Set another `max-height` with `className` or
 * `style`. One highlight follows the pointer from row to row, in CSS alone.
 *
 * A plain table renders on the server and ships no JavaScript. With `rows`
 * it can also be composed of parts, and each app takes those it needs:
 *
 * - TableRows renders the rows, and says when there are none.
 * - TableSort is a header that sorts them, here or with `sortAction`.
 * - TableSelect is a cell that selects a row, or all of them.
 * - TableBar goes in `bar`, with a TableAction for each thing to do with
 *   the selection.
 *
 * @param props - Native `div` attributes, the caption and the rows.
 *
 * @example
 * const view = (
 *   <Table caption="Planets">
 *     <tbody>
 *       <tr>
 *         <th scope="row">Earth</th>
 *         <td data-numeric>12,756</td>
 *       </tr>
 *     </tbody>
 *   </Table>
 * )
 *
 * @example
 * const view = (
 *   <Table caption="Planets" rows={planets}>
 *     <thead>
 *       <tr>
 *         <TableSort by="name">Name</TableSort>
 *         <TableSort by="diameter" data-numeric>Diameter</TableSort>
 *       </tr>
 *     </thead>
 *     <TableRows />
 *   </Table>
 * )
 */
export function Table({
  size = 'medium',
  caption,
  hideCaption = false,
  bar,
  rows,
  sort,
  sortAction,
  selection,
  defaultSelection,
  onSelectionChange,
  locale,
  className,
  children,
  ...props
}: TableProps) {
  const captionId = useId()

  const table = (
    <div className={joinClassNames(styles.root, className)} data-size={size} {...props}>
      <div
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
        className={styles.surface}
        data-bar={bar === undefined ? undefined : true}>
        <table className={styles.table}>
          <caption className={styles.caption} data-hidden={hideCaption || undefined}>
            <span id={captionId}>{caption}</span>
          </caption>
          {children}
        </table>
        <div className={styles.highlight} aria-hidden="true" />
      </div>
      {bar}
    </div>
  )

  if (rows === undefined) {
    return table
  }

  return (
    <TableState
      captionId={captionId}
      rows={rows}
      sort={sort}
      sortAction={sortAction}
      selection={selection}
      defaultSelection={defaultSelection}
      onSelectionChange={onSelectionChange}
      locale={locale}>
      {table}
    </TableState>
  )
}
