'use client'

import { type ComponentProps } from 'react'
import { Spinner } from 'design:components/Spinner'
import { useTable } from 'design:components/TableContext'

/**
 * Props for the TableSort component, extending the native `th`
 * attributes, including `ref`.
 *
 * @example
 * const props: TableSortProps = { by: 'size', children: 'Size' }
 * const view = <TableSort {...props} />
 */
export interface TableSortProps extends ComponentProps<'th'> {
  /**
   * The key in the `sortValues` of each row, and what `sortAction` gets.
   *
   * @example
   * const view = <TableSort by="size" data-numeric>Size</TableSort>
   */
  readonly by: string
}

/**
 * Renders a header cell whose press sorts the rows of the Table, and a
 * second press turns them around. While `sortAction` loads them, a
 * spinner takes the place of the arrow and no header can be pressed.
 *
 * @param props - Native `th` attributes and what to sort by.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const view = (
 *   <Table caption="Files" rows={rows}>
 *     <thead>
 *       <tr>
 *         <TableSort by="name">Name</TableSort>
 *       </tr>
 *     </thead>
 *     <TableRows />
 *   </Table>
 * )
 */
export function TableSort({ by, children, ...props }: TableSortProps) {
  const { order, isSorting, sortBy } = useTable('TableSort')
  const isCurrent = order.by === by
  const isBusy = isSorting && isCurrent

  return (
    <th scope="col" {...props} aria-sort={isCurrent ? order.direction : 'none'}>
      <button
        type="button"
        aria-disabled={isSorting || undefined}
        aria-busy={isBusy}
        onClick={() => sortBy(by)}>
        {children}
        {isBusy && <Spinner />}
      </button>
    </th>
  )
}
