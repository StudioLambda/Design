'use client'

import { createContext, use } from 'react'
import { type TableOrder, type TableRow } from 'design:components/Table'

/**
 * What a Table with `rows` shares with its parts.
 */
export interface TableContextValue {
  /**
   * The rows in the order they show.
   */
  readonly rows: readonly TableRow[]

  /**
   * How they are sorted. While others load it is already the new order.
   */
  readonly order: TableOrder

  /**
   * Whether the rows in the new order are still loading.
   */
  readonly isSorting: boolean

  /**
   * Sorts by a value, or turns the direction around when it does already.
   */
  readonly sortBy: (by: string) => void

  /**
   * Ids of the selected rows, also of those that are not here.
   */
  readonly selection: readonly string[]

  /**
   * Whether an action is running on them, and they cannot change.
   */
  readonly isActing: boolean

  /**
   * Selects a row, or all of them without an `id`, or undoes that.
   */
  readonly toggle: (id?: string) => void

  /**
   * Selects none.
   */
  readonly clear: () => void

  /**
   * Runs an action on the selection, and clears it once that is done.
   * Call it inside a transition.
   */
  readonly act: (action: (ids: readonly string[]) => Promise<void>) => Promise<void>
}

/**
 * Connects the parts of a Table. It is `null` in one without `rows`.
 */
export const TableContext = createContext<TableContextValue | null>(null)

/**
 * The `id` of the row around a cell. It is `null` in the header.
 */
export const TableRowContext = createContext<string | null>(null)

/**
 * Reads what a Table shares with its parts.
 *
 * @param part - Name of the part, for the error.
 * @returns The rows, their order, the selection and how to change them.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const { selection, toggle } = useTable('TableSelect')
 */
export function useTable(part: string) {
  const table = use(TableContext)

  if (table === null) {
    throw new Error(`${part} requires a <Table> parent with rows`)
  }

  return table
}
