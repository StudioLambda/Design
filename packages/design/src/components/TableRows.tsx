'use client'

import { type ComponentProps, type ReactNode } from 'react'
import { TableRowContext, useTable } from 'design:components/TableContext'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Table.module.css'

/**
 * More columns than a table has. The cell spans those that there are.
 */
const allColumns = 100

/**
 * Props for the TableRows component, extending the native `tbody`
 * attributes, including `ref`.
 *
 * @example
 * const props: TableRowsProps = { empty: 'No files left' }
 * const view = <TableRows {...props} />
 */
export interface TableRowsProps extends Omit<ComponentProps<'tbody'>, 'children'> {
  /**
   * What to show when there are no rows. Defaults to `Nothing here yet`.
   *
   * @example
   * const view = <TableRows empty="No files left" />
   */
  readonly empty?: ReactNode
}

/**
 * Renders the `rows` of the Table around it, in their order, in a native
 * `tbody`. They dim while `sortAction` loads others.
 *
 * @param props - Native `tbody` attributes and what an empty table says.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const view = (
 *   <Table caption="Files" rows={rows}>
 *     <TableRows empty="No files left" />
 *   </Table>
 * )
 */
export function TableRows({ empty = 'Nothing here yet', className, ...props }: TableRowsProps) {
  const { rows, selection, isSorting } = useTable('TableRows')

  return (
    <tbody {...props} className={joinClassNames(styles.rows, className)} aria-busy={isSorting}>
      {rows.map(({ id, cells }) => (
        <tr key={id} data-selected={selection.includes(id) || undefined}>
          <TableRowContext value={id}>{cells}</TableRowContext>
        </tr>
      ))}
      {rows.length === 0 && (
        <tr>
          <td className={styles.empty} colSpan={allColumns}>
            {empty}
          </td>
        </tr>
      )}
    </tbody>
  )
}
