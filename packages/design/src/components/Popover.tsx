import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Popover.module.css'

/**
 * Props for the Popover component, extending the native `div`
 * attributes, including `ref`. Give it an `id`, which is what a button
 * names to open it. With controls inside, give it a `role` of `dialog`
 * and an `aria-label` as well.
 *
 * @example
 * const props: PopoverProps = { id: 'filters', children: 'Only open issues' }
 * const view = <Popover {...props} />
 */
export interface PopoverProps extends ComponentProps<'div'> {}

/**
 * Renders a panel beside the button that opens it: below when there is
 * room, above when there is not, and never past the edge of the screen.
 * The browser opens and closes it, so it renders on the server and
 * ships no JavaScript.
 *
 * Open it with a button that has a `popoverTarget`, or with
 * `showPopover({ source })` on its `ref`. Either one makes the opener
 * its anchor. Escape and a press outside close it. In a browser without
 * anchor positioning it opens in the middle of the screen.
 *
 * @param props - Native `div` attributes.
 *
 * @example
 * const view = (
 *   <>
 *     <Button popoverTarget="filters">Filters</Button>
 *     <Popover id="filters">Only open issues</Popover>
 *   </>
 * )
 */
export function Popover({ className, ...props }: PopoverProps) {
  return <div popover="auto" className={joinClassNames(styles.root, className)} {...props} />
}
