'use client'

import { useState, type ComponentProps } from 'react'
import { Icon } from 'design:components/Icon'
import { joinClassNames } from 'design:joinClassNames'
import link from './NavigationLink.module.css'
import styles from './Sidebar.module.css'

/**
 * Props for the SidebarToggle component, extending the native button
 * attributes, including `ref`.
 *
 * @example
 * const props: SidebarToggleProps = { defaultCollapsed: true }
 * const view = <SidebarToggle {...props} />
 */
export interface SidebarToggleProps extends Omit<ComponentProps<'button'>, 'onChange'> {
  /**
   * Whether the sidebar starts collapsed. To remember the choice, read it
   * on the server, for example from a cookie. Defaults to `false`.
   *
   * @example
   * const view = <SidebarToggle defaultCollapsed />
   */
  readonly defaultCollapsed?: boolean

  /**
   * Called when it is pressed, with whether the sidebar is now collapsed.
   *
   * @example
   * const view = (
   *   <SidebarToggle
   *     onChange={(isCollapsed) => {
   *       document.cookie = `sidebar=${isCollapsed}`
   *     }}
   *   />
   * )
   */
  readonly onChange?: (isCollapsed: boolean) => void
}

/**
 * Renders the button that collapses a Sidebar to its icons, and opens it
 * again. Put it directly in the Sidebar, after the groups, and give each
 * NavigationLink an icon. The links keep their names for screen readers.
 *
 * It only holds the state. The Sidebar reads it from the button in CSS,
 * and stays a server component. The sheet of a narrow space never
 * collapses, so the button is not there.
 *
 * @param props - Native button attributes and the state. The children are
 * its label, `Collapse` unless set.
 *
 * @example
 * const view = (
 *   <Sidebar>
 *     <SidebarGroup>
 *       <NavigationLink href="/projects/" icon={<FolderIcon />}>
 *         Projects
 *       </NavigationLink>
 *     </SidebarGroup>
 *     <SidebarToggle />
 *   </Sidebar>
 * )
 */
export function SidebarToggle({
  defaultCollapsed = false,
  onChange,
  onClick,
  className,
  children = 'Collapse',
  ...props
}: SidebarToggleProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)

  function onToggle(event: Parameters<NonNullable<typeof onClick>>[0]) {
    onClick?.(event)
    setIsCollapsed(!isCollapsed)
    onChange?.(!isCollapsed)
  }

  return (
    <button
      type="button"
      aria-pressed={isCollapsed}
      className={joinClassNames(link.root, styles.toggle, className)}
      onClick={onToggle}
      {...props}>
      <Icon path="M4.5 3h9A1.5 1.5 0 0 1 15 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3ZM7.5 3v12" />
      <span className={link.label}>{children}</span>
    </button>
  )
}
