'use client'

import { use, type ComponentProps } from 'react'
import { Checkbox } from 'design:components/Checkbox'
import { TableRowContext, useTable } from 'design:components/TableContext'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Table.module.css'

/**
 * Props for the TableSelect component, extending the native cell
 * attributes, including `ref`.
 *
 * @example
 * const props: TableSelectProps = { label: 'Annual report' }
 * const view = <TableSelect {...props} />
 */
export interface TableSelectProps extends Omit<ComponentProps<'td'>, 'children'> {
  /**
   * Accessible name of the checkbox, which is not shown: the name of the
   * row, or what the one in the header does.
   *
   * @example
   * const view = <TableSelect label="Select all" />
   */
  readonly label: string
}

/**
 * Renders a cell with a checkbox. In the `cells` of a row it selects that
 * row, and in the header all of them. A TableBar shows how many there are
 * and what to do with them.
 *
 * @param props - Native cell attributes and the name of the checkbox.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const cells = (
 *   <>
 *     <TableSelect label="Annual report" />
 *     <th scope="row">Annual report</th>
 *   </>
 * )
 */
export function TableSelect({ label, className, ...props }: TableSelectProps) {
  const { rows, selection, isActing, toggle } = useTable('TableSelect')
  const rowId = use(TableRowContext)
  const ids = rowId === null ? rows.map((row) => row.id) : [rowId]
  const selected = ids.filter((id) => selection.includes(id)).length
  const Element = rowId === null ? 'th' : 'td'

  return (
    <Element
      scope={rowId === null ? 'col' : undefined}
      {...props}
      className={joinClassNames(styles.select, className)}>
      <Checkbox
        aria-label={label}
        checked={selected > 0 && selected === ids.length}
        indeterminate={selected > 0 && selected < ids.length}
        disabled={ids.length === 0}
        aria-disabled={isActing || undefined}
        onChange={() => toggle(rowId ?? undefined)}
      />
    </Element>
  )
}
