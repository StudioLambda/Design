'use client'

import { useState, type ReactNode } from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import { useTable } from 'design:components/TableContext'
import { usePresence } from 'design:hooks/usePresence'
import styles from './TableBar.module.css'

/**
 * Props for the TableBar component. They are its content, and it takes
 * no attributes.
 *
 * @example
 * const props: TableBarProps = { children: <TableAction action={archive}>Archive</TableAction> }
 * const view = <TableBar {...props} />
 */
export interface TableBarProps {
  /**
   * What can be done with the selected rows, as TableAction elements.
   * Without any, the bar only says how many there are.
   *
   * @example
   * const view = <TableBar><TableAction action={archive}>Archive</TableAction></TableBar>
   */
  readonly children?: ReactNode

  /**
   * Goes before the number of selected rows, as in `Selected: 3`.
   * Defaults to `Selected`.
   *
   * @example
   * const view = <TableBar selectedLabel="Seleccionats" />
   */
  readonly selectedLabel?: string

  /**
   * Accessible name of the button that clears the selection. Defaults to
   * `Clear the selection`.
   *
   * @example
   * const view = <TableBar clearLabel="Treu la selecció" />
   */
  readonly clearLabel?: string
}

/**
 * Renders how many rows are selected and what to do with them. It goes in
 * the `bar` of a Table, and covers the caption while there are some, so
 * nothing moves.
 *
 * @param props - The actions and the labels.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const bar = <TableBar><TableAction action={archive}>Archive</TableAction></TableBar>
 * const view = <Table caption="Files" rows={rows} bar={bar}><TableRows /></Table>
 */
export function TableBar({
  children,
  selectedLabel = 'Selected',
  clearLabel = 'Clear the selection',
}: TableBarProps) {
  const { selection, isActing, clear } = useTable('TableBar')

  const [lastCount, setLastCount] = useState(selection.length)
  const { phase, onTransitionEnd } = usePresence(selection.length > 0)

  // On its way out it says what it said last.
  if (selection.length > 0 && selection.length !== lastCount) {
    setLastCount(selection.length)
  }

  if (phase === 'gone') {
    return null
  }

  return (
    <div
      className={styles.root}
      data-phase={phase}
      inert={phase === 'leaving'}
      onTransitionEnd={onTransitionEnd}>
      <span className={styles.count} role="status">
        {`${selectedLabel}: ${lastCount}`}
      </span>
      <span className={styles.actions}>
        {children}
        <Button
          label={clearLabel}
          icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
          disabled={isActing}
          onClick={clear}
        />
      </span>
    </div>
  )
}
