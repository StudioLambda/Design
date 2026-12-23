'use client'

import { useTransition, type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './MenuItem.module.css'

/**
 * Props for the MenuItem component, extending the native `a`
 * attributes, including `ref`. With an `href` it is a real link, which
 * opens in a new tab as any other. The click belongs to `action`, so
 * `onClick` is not accepted.
 *
 * @example
 * const props: MenuItemProps = { action: async () => {}, children: 'Archive' }
 * const view = <MenuItem {...props} />
 */
export interface MenuItemProps extends Omit<ComponentProps<'a'>, 'onClick'> {
  /**
   * Runs inside a transition when the item is chosen, once the menu has
   * closed. Accepts a Server Function. The item is not available again
   * until it settles, and a rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <MenuItem action={archive}>Archive</MenuItem>
   */
  readonly action?: () => void | Promise<void>

  /**
   * Whether the item cannot be chosen now. It stays in view, and the
   * keyboard skips it. Defaults to `false`.
   *
   * @example
   * const view = <MenuItem disabled action={archive}>Archive</MenuItem>
   */
  readonly disabled?: boolean
}

/**
 * Renders one choice of a Menu, either an `action` or a link. An icon
 * goes in `children`, before the label.
 *
 * @param props - Native `a` attributes, the action and whether it is disabled.
 *
 * @example
 * const view = (
 *   <Menu id="project-menu" label="Project">
 *     <MenuItem href="/settings/">Settings</MenuItem>
 *     <MenuItem action={archive}>Archive</MenuItem>
 *   </Menu>
 * )
 */
export function MenuItem({ action, disabled = false, href, className, ...props }: MenuItemProps) {
  const [isPending, startTransition] = useTransition()
  const isUnavailable = disabled || isPending

  function onClick() {
    if (isUnavailable || action === undefined) {
      return
    }

    startTransition(async function () {
      await action()
    })
  }

  return (
    <a
      role="menuitem"
      tabIndex={-1}
      {...props}
      // Without one it is not a link, so it cannot be followed either.
      href={isUnavailable ? undefined : href}
      className={joinClassNames(styles.root, className)}
      aria-disabled={isUnavailable}
      aria-busy={isPending}
      onClick={onClick}
    />
  )
}
