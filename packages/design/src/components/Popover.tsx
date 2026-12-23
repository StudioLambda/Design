import { useId, type ComponentProps } from 'react'
import { PopoverAnchor } from 'design:components/PopoverAnchor'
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
 * The browser opens and closes it, so it renders on the server. It
 * ships only a small script, for browsers without anchor positioning.
 *
 * Open it with a button that has a `popoverTarget`, or with
 * `showPopover({ source })` on its `ref`. Either one makes the opener
 * its anchor. Escape and a press outside close it.
 *
 * A Link with `interestFor` shows it on hover and on keyboard focus, for a
 * preview of where the link goes. Touch may never show that one, so it only
 * adds to what the link already says.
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
 *
 * @example
 * const view = (
 *   <>
 *     <Link href="/ada/" interestFor="ada">Ada</Link>
 *     <Popover id="ada">Writes about looms.</Popover>
 *   </>
 * )
 */
export function Popover({ id, className, children, ...props }: PopoverProps) {
  const ownId = useId()
  const resolvedId = id ?? ownId

  return (
    <div
      id={resolvedId}
      popover="auto"
      className={joinClassNames(styles.root, className)}
      {...props}>
      {children}
      <PopoverAnchor id={resolvedId} />
    </div>
  )
}
