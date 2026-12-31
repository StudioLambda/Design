import { useId, type ComponentProps, type ReactNode } from 'react'
import { Button } from 'design:components/Button'
import { HoverFill } from 'design:components/HoverFill'
import { Icon } from 'design:components/Icon'
import { SidebarLinks } from 'design:components/SidebarLinks'
import { joinClassNames } from 'design:joinClassNames'
import scroll from './ScrollArea.module.css'
import styles from './Sidebar.module.css'

/**
 * Props for the Sidebar component, extending the native `nav`
 * attributes, including `ref`. Its children are SidebarGroup elements.
 *
 * It stays in view, below the bar of the AppShell if there is one. Set `--λ-sidebar-top`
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

  /**
   * The name or logo of the app, usually a link to its start. The Sidebar is
   * then the whole frame of the app, with no Header above it: this goes over
   * the links, and in a bar at the top of the page under 40rem. Defaults to
   * none. An `<img>` gets its height here.
   *
   * @example
   * const view = <Sidebar brand={<a href="/">Studio</a>} />
   */
  readonly brand?: ReactNode

  /**
   * What the whole app has at hand, such as a search: one or two
   * SidebarButton elements. They go below the brand, and under 40rem they are
   * icons beside it. Defaults to nothing.
   *
   * @example
   * const view = (
   *   <Sidebar
   *     brand={<a href="/">Studio</a>}
   *     actions={<SidebarButton icon={<SearchIcon />}>Search</SidebarButton>}
   *   />
   * )
   */
  readonly actions?: ReactNode

  /**
   * What is always at the bottom, such as the account. The links scroll
   * above it. Defaults to nothing.
   *
   * @example
   * const view = (
   *   <Sidebar footer={<SidebarButton icon={<Avatar name="Ana" />}>Ana</SidebarButton>} />
   * )
   */
  readonly footer?: ReactNode
}

/**
 * Renders the main navigation of an app at the side. It goes in the
 * `sidebar` of an AppShell, whose width it follows.
 *
 * With a `brand` it is all the frame that an app needs. In an AppShell as wide
 * as the window it then has the lines of a Section with a description,
 * `titleSize="heading"` and `gap="huge"`: the brand is level with the title,
 * the first action with the description, and the links with the content.
 * Without one it goes below the Header of the AppShell. For pages inside pages, give a
 * NavigationLink its `pages`: only the way to the current one is open.
 *
 * In a wide shell it stands in place, and stays in view while the page
 * scrolls. In one under 40rem the links open as a sheet over the page, from
 * a button in the bar with the brand, or on its own when there is none. The
 * sheet is a native popover, so Escape or a press outside closes it, with no
 * JavaScript.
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
 * @param props - Native `nav` attributes, the label, and what goes around the links.
 *
 * @example
 * const view = (
 *   <Sidebar brand={<a href="/">Studio</a>}>
 *     <SidebarGroup>
 *       <NavigationLink href="/projects/" aria-current="page">
 *         Projects
 *       </NavigationLink>
 *     </SidebarGroup>
 *   </Sidebar>
 * )
 */
export function Sidebar({
  label = 'Menu',
  brand,
  actions,
  footer,
  id,
  className,
  children,
  ...props
}: SidebarProps) {
  const generatedId = useId()
  const resolvedId = id ?? generatedId
  const hasBar = brand !== undefined || actions !== undefined
  const icon = <Icon path="M3 5h12M3 9h12M3 13h12" />

  return (
    <div className={styles.root} data-bar={hasBar || undefined}>
      {hasBar ? (
        <header className={styles.bar}>
          <div className={styles.brand}>{brand}</div>
          {actions}
          <Button className={styles.opener} label={label} icon={icon} popoverTarget={resolvedId} />
        </header>
      ) : (
        <Button className={styles.opener} popoverTarget={resolvedId}>
          {icon}
          {label}
        </Button>
      )}
      <nav
        id={resolvedId}
        popover="auto"
        aria-label={label}
        className={joinClassNames(styles.sheet, className)}
        {...props}>
        <div className={joinClassNames(scroll.root, styles.links)}>
          <HoverFill />
          <SidebarLinks>{children}</SidebarLinks>
        </div>
        {footer !== undefined && <div className={styles.footer}>{footer}</div>}
      </nav>
    </div>
  )
}
