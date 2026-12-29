'use client'

import { useTransition, type ComponentProps, type MouseEvent } from 'react'
import { Spinner } from 'design:components/Spinner'
import { joinClassNames } from 'design:joinClassNames'
import styles from './MenuItem.module.css'

/**
 * Props for the MenuItem component, extending the native `a`
 * attributes, including `ref`. With an `href` it is a real link, which
 * opens in a new tab as any other. The click belongs to `action`, so
 * `onClick` is not accepted. In a menu of pages, mark the current one with
 * `aria-current="page"`.
 *
 * @example
 * const props: MenuItemProps = { action: async () => {}, children: 'Archive' }
 * const view = <MenuItem {...props} />
 */
export interface MenuItemProps extends Omit<ComponentProps<'a'>, 'onClick'> {
  /**
   * Runs inside a transition when the item is chosen. Accepts a Server
   * Function. The item shows a spinner and is not available until the
   * action settles, and then the menu closes. A rejection reaches the
   * nearest error boundary.
   *
   * @example
   * const view = <MenuItem action={archive}>Archive</MenuItem>
   */
  readonly action?: () => Promise<void>

  /**
   * Whether the item cannot be chosen now. It stays in view, and the
   * keyboard skips it. Defaults to `false`.
   *
   * @example
   * const view = <MenuItem disabled action={archive}>Archive</MenuItem>
   */
  readonly disabled?: boolean

  /**
   * Use `danger` for what cannot be undone, such as deleting. Defaults
   * to `plain`.
   *
   * @example
   * const view = <MenuItem variant="danger" action={remove}>Delete</MenuItem>
   */
  readonly variant?: 'plain' | 'danger'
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
export function MenuItem({
  action,
  disabled = false,
  variant = 'plain',
  href,
  className,
  children,
  ...props
}: MenuItemProps) {
  const [isPending, startTransition] = useTransition()
  const isUnavailable = disabled || isPending

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (isUnavailable || action === undefined) {
      return
    }

    const menu = event.currentTarget.closest<HTMLElement>('[role="menu"]')

    startTransition(async function () {
      await action()
      menu?.hidePopover()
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
      data-variant={variant}
      aria-disabled={isUnavailable}
      aria-busy={isPending}
      // Menu closes at once for the others.
      data-action={action !== undefined || undefined}
      onClick={onClick}>
      {children}
      {isPending && (
        <span className={styles.spinner}>
          <Spinner />
        </span>
      )}
    </a>
  )
}
