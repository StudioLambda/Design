'use client'

import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import {
  useId,
  useOptimistic,
  useRef,
  useState,
  useTransition,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { BusyButton } from 'design:components/BusyButton'
import { Checkbox } from 'design:components/Checkbox'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { Spinner } from 'design:components/Spinner'
import { Table } from 'design:components/Table'
import { useControlled } from 'design:hooks/useControlled'
import { joinClassNames } from 'design:joinClassNames'
import { sortRows } from 'design:sortRows'
import { glide } from 'design:springs'
import styles from './DataTable.module.css'

/**
 * A column of a DataTable.
 *
 * @example
 * const column: DataTableColumn = { key: 'size', title: 'Size', numeric: true, sortable: true }
 */
export interface DataTableColumn {
  /**
   * Finds the cell of each row. Unique in the table.
   *
   * @example
   * const column: DataTableColumn = { key: 'size', title: 'Size' }
   */
  readonly key: string

  /**
   * What the header says.
   *
   * @example
   * const column: DataTableColumn = { key: 'size', title: 'Size' }
   */
  readonly title: ReactNode

  /**
   * Whether it holds numbers, which line up at the end. Defaults to `false`.
   *
   * @example
   * const column: DataTableColumn = { key: 'size', title: 'Size', numeric: true }
   */
  readonly numeric?: boolean

  /**
   * Whether pressing its header sorts the rows. Defaults to `false`.
   *
   * @example
   * const column: DataTableColumn = { key: 'size', title: 'Size', sortable: true }
   */
  readonly sortable?: boolean
}

/**
 * A row of a DataTable.
 *
 * @example
 * const row: DataTableRow = { id: 'a1', cells: { name: 'Invoice', size: 120 } }
 */
export interface DataTableRow {
  /**
   * Identifies the row in the selection. Unique in the table.
   *
   * @example
   * const row: DataTableRow = { id: 'a1', cells: { name: 'Invoice' } }
   */
  readonly id: string

  /**
   * What each column shows, by its key.
   *
   * @example
   * const row: DataTableRow = { id: 'a1', cells: { state: <Badge>Paid</Badge> } }
   */
  readonly cells: Readonly<Record<string, ReactNode>>

  /**
   * What to sort by, by the key of the column. A cell that is a text or a
   * number sorts by itself, so only the others need it.
   *
   * @example
   * const row: DataTableRow = {
   *   id: 'a1',
   *   cells: { state: <Badge>Paid</Badge> },
   *   sortValues: { state: 'paid' },
   * }
   */
  readonly sortValues?: Readonly<Record<string, string | number>>
}

/**
 * How the rows of a DataTable are sorted.
 *
 * @example
 * const sort: DataTableSort = { key: 'size', direction: 'descending' }
 */
export interface DataTableSort {
  /**
   * Key of the column.
   *
   * @example
   * const sort: DataTableSort = { key: 'size', direction: 'descending' }
   */
  readonly key: string

  /**
   * Which end goes first, in the words of `aria-sort`.
   *
   * @example
   * const sort: DataTableSort = { key: 'size', direction: 'descending' }
   */
  readonly direction: 'ascending' | 'descending'
}

/**
 * Something to do with the selected rows of a DataTable.
 *
 * @example
 * const bulkAction: DataTableBulkAction = { label: 'Archive', action: archive }
 */
export interface DataTableBulkAction {
  /**
   * What the button says. Unique in the table.
   *
   * @example
   * const bulkAction: DataTableBulkAction = { label: 'Archive', action: archive }
   */
  readonly label: string

  /**
   * Gets the ids of the selected rows, and accepts a Server Function.
   * The selection is cleared once it is done. A rejection reaches the
   * nearest error boundary.
   *
   * @example
   * const bulkAction: DataTableBulkAction = { label: 'Archive', action: archive }
   */
  readonly action: (ids: readonly string[]) => Promise<void>

  /**
   * Use `danger` for what cannot be undone, such as deleting. Defaults
   * to `plain`.
   *
   * @example
   * const bulkAction: DataTableBulkAction = { label: 'Delete', action: remove, variant: 'danger' }
   */
  readonly variant?: 'plain' | 'danger'
}

/**
 * Props for the DataTable component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: DataTableProps = {
 *   caption: 'Files',
 *   columns: [{ key: 'name', title: 'Name' }],
 *   rows: [{ id: 'a1', cells: { name: 'Invoice' } }],
 * }
 * const view = <DataTable {...props} />
 */
export interface DataTableProps extends Omit<ComponentProps<'div'>, 'children'> {
  /**
   * What the table shows. It is visible, and names the area that scrolls.
   *
   * @example
   * const view = <DataTable caption="Files" columns={columns} rows={files} />
   */
  readonly caption: ReactNode

  /**
   * The columns, in order. The first one names each row.
   *
   * @example
   * const view = <DataTable caption="Files" columns={columns} rows={files} />
   */
  readonly columns: readonly DataTableColumn[]

  /**
   * The rows, in the order they have before anything is sorted.
   *
   * @example
   * const view = <DataTable caption="Files" columns={columns} rows={files} />
   */
  readonly rows: readonly DataTableRow[]

  /**
   * How `rows` are sorted. With `sortAction` it is the order that the
   * caller loaded, and without it the first one. Defaults to none.
   *
   * @example
   * const sort: DataTableSort = { key: 'name', direction: 'ascending' }
   * const view = <DataTable caption="Files" columns={columns} rows={files} sort={sort} />
   */
  readonly sort?: DataTableSort

  /**
   * Loads the rows in another order, in place of sorting those that are
   * here, and accepts a Server Function. The rows stay until the new ones
   * arrive. Pass the new order in `sort` with them.
   *
   * @example
   * const view = (
   *   <DataTable caption="Files" columns={columns} rows={files} sort={sort} sortAction={load} />
   * )
   */
  readonly sortAction?: (sort: DataTableSort) => Promise<void>

  /**
   * Whether rows can be selected. Defaults to `true` with `bulkActions`,
   * and to `false` without.
   *
   * @example
   * const view = <DataTable caption="Files" columns={columns} rows={files} selectable />
   */
  readonly selectable?: boolean

  /**
   * Ids of the selected rows, when the caller keeps them. Those of rows
   * on another page stay in it.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Files"
   *     columns={columns}
   *     rows={files}
   *     selection={selection}
   *     onSelectionChange={setSelection}
   *     selectable
   *   />
   * )
   */
  readonly selection?: readonly string[]

  /**
   * Ids selected at first, when the component keeps them. Defaults to none.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Files"
   *     columns={columns}
   *     rows={files}
   *     defaultSelection={['a1']}
   *     selectable
   *   />
   * )
   */
  readonly defaultSelection?: readonly string[]

  /**
   * Called with the ids of all the selected rows when they change.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Files"
   *     columns={columns}
   *     rows={files}
   *     onSelectionChange={setSelection}
   *     selectable
   *   />
   * )
   */
  readonly onSelectionChange?: (selection: readonly string[]) => void

  /**
   * What can be done with the selected rows. The buttons take the place
   * of the caption while there are some. Defaults to none.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Files"
   *     columns={columns}
   *     rows={files}
   *     bulkActions={[{ label: 'Archive', action: archive }]}
   *   />
   * )
   */
  readonly bulkActions?: readonly DataTableBulkAction[]

  /**
   * Language that sorts the texts. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <DataTable caption="Fitxers" columns={columns} rows={files} locale="ca" />
   */
  readonly locale?: string

  /**
   * Shown when there are no rows. Defaults to `Nothing here yet`.
   *
   * @example
   * const view = <DataTable caption="Files" columns={columns} rows={[]} emptyLabel="No files" />
   */
  readonly emptyLabel?: ReactNode

  /**
   * Accessible name of the checkbox in the header. Defaults to `Select all`.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Fitxers"
   *     columns={columns}
   *     rows={files}
   *     selectAllLabel="Selecciona-ho tot"
   *     selectable
   *   />
   * )
   */
  readonly selectAllLabel?: string

  /**
   * Goes before the number of selected rows, as in `Selected: 3`.
   * Defaults to `Selected`.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Fitxers"
   *     columns={columns}
   *     rows={files}
   *     selectedLabel="Seleccionats"
   *     selectable
   *   />
   * )
   */
  readonly selectedLabel?: string

  /**
   * Accessible name of the button that clears the selection. Defaults to
   * `Clear the selection`.
   *
   * @example
   * const view = (
   *   <DataTable
   *     caption="Fitxers"
   *     columns={columns}
   *     rows={files}
   *     clearLabel="Treu la selecció"
   *     selectable
   *   />
   * )
   */
  readonly clearLabel?: string
}

/**
 * Renders a Table from data, whose rows can be sorted, selected and
 * acted on together. Without those needs, use Table, which renders on
 * the server.
 *
 * `className` and the other attributes go on the element around it all.
 *
 * @param props - Native `div` attributes, the columns, the rows and what they can do.
 *
 * @example
 * const view = (
 *   <DataTable
 *     caption="Files"
 *     columns={[
 *       { key: 'name', title: 'Name', sortable: true },
 *       { key: 'size', title: 'Size', sortable: true, numeric: true },
 *     ]}
 *     rows={[{ id: 'a1', cells: { name: 'Invoice', size: 120 } }]}
 *     bulkActions={[{ label: 'Archive', action: archive }]}
 *   />
 * )
 */
export function DataTable({
  caption,
  columns,
  rows,
  sort,
  sortAction,
  bulkActions = [],
  selectable,
  selection,
  defaultSelection = [],
  onSelectionChange,
  locale = 'en',
  emptyLabel = 'Nothing here yet',
  selectAllLabel = 'Select all',
  selectedLabel = 'Selected',
  clearLabel = 'Clear the selection',
  className,
  ...props
}: DataTableProps) {
  const id = useId()
  const isSelectable = selectable ?? bulkActions.length > 0
  const rootReference = useRef<HTMLDivElement>(null)
  const [ownSort, setOwnSort] = useState(sort)
  const [loadedSort, setLoadingSort] = useOptimistic(sort)
  const [isSorting, startSorting] = useTransition()
  const [isActing, startActing] = useTransition()
  const [running, setRunning] = useOptimistic<string | undefined>(undefined)
  const [selected, setSelected] = useControlled({
    value: selection,
    defaultValue: defaultSelection,
    onChange: onSelectionChange,
  })

  const shownSort = sortAction === undefined ? ownSort : loadedSort
  const shownRows = sortAction === undefined ? sortRows(rows, ownSort, locale) : rows
  const selectedHere = rows.filter((row) => selected.includes(row.id)).length

  function changeSort(key: string) {
    const isAscending = shownSort?.key === key && shownSort.direction === 'ascending'
    const next: DataTableSort = { key, direction: isAscending ? 'descending' : 'ascending' }

    if (sortAction === undefined) {
      setOwnSort(next)
    } else if (!isSorting) {
      startSorting(async function () {
        setLoadingSort(next)
        await sortAction(next)
      })
    }
  }

  function toggleRow(rowId: string) {
    if (!isActing) {
      setSelected(
        selected.includes(rowId)
          ? selected.filter((other) => other !== rowId)
          : [...selected, rowId]
      )
    }
  }

  function toggleAll() {
    if (isActing) {
      return
    }

    const ids = rows.map((row) => row.id)
    const others = selected.filter((rowId) => !ids.includes(rowId))

    setSelected(selectedHere === rows.length ? others : [...others, ...ids])
  }

  function clear() {
    setSelected([])

    // The button that had the focus goes away.
    rootReference.current?.querySelector('input')?.focus()
  }

  function run({ label, action }: DataTableBulkAction) {
    if (isActing) {
      return
    }

    startActing(async function () {
      setRunning(label)
      await action(selected)
      startActing(clear)
    })
  }

  return (
    <div {...props} className={joinClassNames(styles.root, className)}>
      <div ref={rootReference} className={styles.frame}>
        <Table caption={caption} className={styles.table} aria-busy={isSorting}>
          <thead>
            <tr>
              {isSelectable && (
                <th scope="col" className={styles.select}>
                  <Checkbox
                    aria-label={selectAllLabel}
                    checked={rows.length > 0 && selectedHere === rows.length}
                    indeterminate={selectedHere > 0 && selectedHere < rows.length}
                    disabled={rows.length === 0}
                    aria-disabled={isActing || undefined}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map(({ key, title, numeric, sortable }) => (
                <th
                  key={key}
                  scope="col"
                  data-numeric={numeric || undefined}
                  aria-sort={
                    sortable ? (shownSort?.key === key ? shownSort.direction : 'none') : undefined
                  }>
                  {sortable ? (
                    <button
                      type="button"
                      aria-disabled={isSorting || undefined}
                      aria-busy={isSorting && shownSort?.key === key}
                      onClick={() => changeSort(key)}>
                      {title}
                      {isSorting && shownSort?.key === key && <Spinner />}
                    </button>
                  ) : (
                    title
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.rows}>
            {shownRows.map((row) => (
              <tr key={row.id} data-selected={selected.includes(row.id) || undefined}>
                {isSelectable && (
                  <td className={styles.select}>
                    <Checkbox
                      aria-labelledby={`${id}-${row.id}`}
                      checked={selected.includes(row.id)}
                      aria-disabled={isActing || undefined}
                      onChange={() => toggleRow(row.id)}
                    />
                  </td>
                )}
                {columns.map(({ key, numeric }, index) =>
                  index === 0 ? (
                    <th key={key} id={`${id}-${row.id}`} scope="row">
                      {row.cells[key]}
                    </th>
                  ) : (
                    <td key={key} data-numeric={numeric || undefined}>
                      {row.cells[key]}
                    </td>
                  )
                )}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className={styles.empty} colSpan={columns.length + (isSelectable ? 1 : 0)}>
                  {emptyLabel}
                </td>
              </tr>
            )}
          </tbody>
        </Table>
        <MotionConfig reducedMotion="user" transition={glide}>
          <AnimatePresence initial={false}>
            {selected.length > 0 && (
              <motion.div
                className={styles.bar}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}>
                <motion.span
                  className={styles.count}
                  role="status"
                  initial={{ y: 6 }}
                  animate={{ y: 0 }}>
                  {`${selectedLabel}: ${selected.length}`}
                </motion.span>
                <motion.span className={styles.actions} initial={{ y: 6 }} animate={{ y: 0 }}>
                  {bulkActions.map((bulkAction) => (
                    <BusyButton
                      key={bulkAction.label}
                      variant={bulkAction.variant === 'danger' ? 'danger' : 'bare'}
                      isBusy={running === bulkAction.label}
                      aria-disabled={isActing}
                      onClick={() => run(bulkAction)}>
                      {bulkAction.label}
                    </BusyButton>
                  ))}
                  <IconButton
                    label={clearLabel}
                    icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
                    disabled={isActing}
                    onClick={clear}
                  />
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </MotionConfig>
      </div>
    </div>
  )
}
