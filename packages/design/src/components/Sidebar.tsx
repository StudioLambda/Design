import { useId, type ComponentProps } from 'react'
import { Button } from 'design:components/Button'
import { HoverFill } from 'design:components/HoverFill'
import { Icon } from 'design:components/Icon'
import { SidebarLinks } from 'design:components/SidebarLinks'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Sidebar.module.css'

/**
 * Props for the Sidebar component, extending the native `nav`
 * attributes, including `ref`. Its children are SidebarGroup elements.
 *
 * It stays in view below the bar of the AppShell. Set `--λ-sidebar-top`
 * in CSS when the bar has another height.
 *
 * @example
 * const props: SidebarProps = { label: 'Settings', children: <SidebarGroup /> }
 * const view = <Sidebar {...props} />
 */
export interface SidebarProps extends ComponentProps<'nav'> {
  /**
   * Name of the navigation for screen readers, and the text of the
   * button that opens it. Defaults to `Menu`.
   *
   * @example
   * const view = <Sidebar label="Settings" />
   */
  readonly label?: string
}

/**
 * Renders the main navigation of an app at the side. It goes in the
 * `sidebar` of an AppShell, whose width it follows.
 *
 * In a shell under 32rem wide it is a button that opens the navigation
 * as a sheet over the page. The sheet is a native popover, so Escape or
 * a press outside closes it, with no JavaScript. In a wider one the
 * same navigation stands in place, and stays in view while the page
 * scrolls.
 *
 * The highlight slides to the link with `aria-current="page"` when that
 * changes, as long as the Sidebar stays on the page. A fainter fill follows
 * the pointer.
 *
 * A link that loads a new document closes the sheet. A client router
 * keeps it, so call `hidePopover()` on its `ref` when the path
 * changes.
 *
 * Add a SidebarToggle after the groups to let it collapse to icons.
 *
 * @param props - Native `nav` attributes and the label.
 *
 * @example
 * const view = (
 *   <Sidebar>
 *     <SidebarGroup label="Work">
 *       <NavigationLink href="/projects/" aria-current="page">
 *         Projects
 *       </NavigationLink>
 *     </SidebarGroup>
 *   </Sidebar>
 * )
 */
export function Sidebar({ label = 'Menu', id, className, children, ...props }: SidebarProps) {
  const generatedId = useId()
  const resolvedId = id ?? generatedId

  return (
    <>
      <Button className={styles.opener} popoverTarget={resolvedId}>
        <Icon path="M3 5h12M3 9h12M3 13h12" />
        {label}
      </Button>
      <nav
        id={resolvedId}
        popover="auto"
        aria-label={label}
        className={joinClassNames(styles.root, className)}
        {...props}>
        <HoverFill />
        <SidebarLinks>{children}</SidebarLinks>
      </nav>
    </>
  )
}
