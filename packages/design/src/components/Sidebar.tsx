import { useId, type ComponentProps } from 'react'
import { Button } from 'design:components/Button'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Sidebar.module.css'

/**
 * Props for the Sidebar component, extending the native `nav`
 * attributes, including `ref`. Its children are SidebarGroup elements.
 *
 * Set `--eds-sidebar-top` in CSS to keep it below a bar that stays in
 * view. It is `0px` unless set.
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
 * Renders the main navigation of an app at the side. Put it first in a
 * SidebarLayout.
 *
 * In a layout under 32rem wide it is a button that opens the navigation
 * as a sheet over the page. The sheet is a native popover, so Escape or
 * a press outside closes it, with no JavaScript. In a wider layout the
 * same navigation stands in place, and stays in view while the page
 * scrolls.
 *
 * A link that loads a new document closes the sheet. A client router
 * keeps it, so give the Sidebar the path as its `key`, or call
 * `hidePopover()` on its `ref`.
 *
 * @param props - Native `nav` attributes and the label.
 *
 * @example
 * const view = (
 *   <SidebarLayout>
 *     <Sidebar>
 *       <SidebarGroup label="Work">
 *         <SidebarLink href="/projects/" aria-current="page">
 *           Projects
 *         </SidebarLink>
 *       </SidebarGroup>
 *     </Sidebar>
 *     <main>Projects</main>
 *   </SidebarLayout>
 * )
 */
export function Sidebar({ label = 'Menu', id, className, ...props }: SidebarProps) {
  const generatedId = useId()
  const resolvedId = id ?? generatedId

  return (
    <>
      <Button className={styles.opener} popoverTarget={resolvedId}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <path d="M3 5h12M3 9h12M3 13h12" />
        </svg>
        {label}
      </Button>
      <nav
        id={resolvedId}
        popover="auto"
        aria-label={label}
        className={joinClassNames(styles.root, className)}
        {...props}
      />
    </>
  )
}
