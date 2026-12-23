'use client'

import { startTransition, useOptimistic, type ReactNode } from 'react'
import { type TableDataProps, type TableOrder } from 'design:components/Table'
import { TableContext } from 'design:components/TableContext'
import { useControlled } from 'design:hooks/useControlled'
import { useSavedValue } from 'design:hooks/useSavedValue'
import { sortRows } from 'design:sortRows'

/**
 * The order of rows that nobody sorted.
 */
const unsorted: TableOrder = { by: '', direction: 'ascending' }

/**
 * Props for the TableState component.
 */
interface TableStateProps extends TableDataProps {
  /**
   * The `id` of the caption, which leads to the table on the page.
   */
  readonly captionId: string

  /**
   * The table and its bar.
   */
  readonly children: ReactNode
}

/**
 * Keeps the order and the selection of a Table for its parts. It is
 * internal, and apart from Table so that a table without them ships no
 * JavaScript.
 *
 * @param props - What Table got about its rows.
 */
export function TableState({
  captionId,
  rows = [],
  sort,
  sortAction,
  selection,
  defaultSelection = [],
  onSelectionChange,
  locale = 'en',
  children,
}: TableStateProps) {
  const {
    value: order,
    change: changeOrder,
    isPending: isSorting,
  } = useSavedValue({
    // Sorted here, the order of the caller is only the first one.
    value: sortAction === undefined ? undefined : sort,
    defaultValue: sort ?? unsorted,
    action: sortAction,
  })
  const [isActing, setIsActing] = useOptimistic(false)
  const [selected, setSelected] = useControlled({
    value: selection,
    defaultValue: defaultSelection,
    onChange: onSelectionChange,
  })

  function sortBy(by: string) {
    const isAscending = order.by === by && order.direction === 'ascending'

    changeOrder({ by, direction: isAscending ? 'descending' : 'ascending' })
  }

  function toggle(id?: string) {
    if (isActing) {
      return
    }

    const ids = id === undefined ? rows.map((row) => row.id) : [id]
    const others = selected.filter((other) => !ids.includes(other))
    const isSelected = ids.every((candidate) => selected.includes(candidate))

    setSelected(isSelected ? others : [...others, ...ids])
  }

  function clear() {
    setSelected([])

    // The button that had the focus goes away.
    document.getElementById(captionId)?.closest('table')?.querySelector('input')?.focus()
  }

  async function act(action: (ids: readonly string[]) => Promise<void>) {
    setIsActing(true)
    await action(selected)
    startTransition(clear)
  }

  const value = {
    rows: sortAction === undefined ? sortRows(rows, order, locale) : rows,
    order,
    isSorting,
    sortBy,
    selection: selected,
    isActing,
    toggle,
    clear,
    act,
  }

  return <TableContext value={value}>{children}</TableContext>
}
