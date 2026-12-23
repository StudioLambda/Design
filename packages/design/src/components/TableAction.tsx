'use client'

import { Button, type ButtonBaseProps } from 'design:components/Button'
import { useTable } from 'design:components/TableContext'

/**
 * Props for the TableAction component, extending those of Button,
 * including `ref`.
 *
 * @example
 * const props: TableActionProps = { action: archive, children: 'Archive' }
 * const view = <TableAction {...props} />
 */
export interface TableActionProps extends Omit<ButtonBaseProps, 'href' | 'action' | 'retry'> {
  /**
   * Gets the ids of the selected rows, and accepts a Server Function. The
   * selection is cleared once it is done. Until then it cannot change, and
   * no other action can start. A rejection reaches the nearest error
   * boundary.
   *
   * @example
   * const view = <TableAction action={archive}>Archive</TableAction>
   */
  readonly action: (ids: readonly string[]) => Promise<void>
}

/**
 * Renders a Button in a TableBar, whose action is about the selected rows.
 * It is `bare`, so pass `danger` for what cannot be undone.
 *
 * @param props - Button props, and an action that gets the ids.
 * @throws When there is no Table with `rows` around it.
 *
 * @example
 * const view = <TableAction variant="danger" action={remove}>Delete</TableAction>
 */
export function TableAction({
  action,
  variant = 'bare',
  'aria-disabled': ariaDisabled,
  ...props
}: TableActionProps) {
  const { isActing, act } = useTable('TableAction')

  return (
    <Button
      {...props}
      variant={variant}
      aria-disabled={isActing || ariaDisabled}
      action={() => act(action)}
    />
  )
}
