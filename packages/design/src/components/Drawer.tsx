import { useId } from 'react'
import { Dialog, type DialogProps } from 'design:components/Dialog'
import { DrawerDrag } from 'design:components/DrawerDrag'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Drawer.module.css'

/**
 * Props for the Drawer component, which are those of Dialog and the
 * side. Give it an `id`, which is what a button names to open it.
 *
 * @example
 * const props: DrawerProps = { id: 'filters', title: 'Filters', side: 'end' }
 * const view = <Drawer {...props} />
 */
export interface DrawerProps extends DialogProps {
  /**
   * The edge of the screen it comes from. `start` is the left in a
   * language that is written to the right. Defaults to `end`.
   *
   * @example
   * const view = <Drawer id="details" title="Details" side="bottom" />
   */
  readonly side?: 'start' | 'end' | 'bottom'
}

/**
 * Renders a modal panel that slides in from an edge of the screen, for
 * something longer than a Dialog, such as filters or the details of a
 * row. It opens and closes as a Dialog does. It can also be dragged by
 * its header back to its edge, or from anywhere with a finger when it is
 * at a side.
 *
 * @param props - Dialog props and the side.
 *
 * @example
 * const view = (
 *   <>
 *     <Button command="show-modal" commandFor="filters">Filters</Button>
 *     <Drawer id="filters" title="Filters">…</Drawer>
 *   </>
 * )
 */
export function Drawer({ side = 'end', id, className, children, ...props }: DrawerProps) {
  const ownId = useId()
  const resolvedId = id ?? ownId

  return (
    <Dialog
      {...props}
      id={resolvedId}
      className={joinClassNames(styles.root, className)}
      data-side={side}>
      {children}
      <DrawerDrag id={resolvedId} side={side} />
    </Dialog>
  )
}
