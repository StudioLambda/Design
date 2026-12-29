import { type ComponentProps, type ReactNode } from 'react'
import { type ButtonProps } from 'design:components/Button'
import { joinClassNames } from 'design:joinClassNames'
import link from './NavigationLink.module.css'
import styles from './Sidebar.module.css'

/**
 * Props for the SidebarButton component, extending the native button
 * attributes, including `ref`. Its children are the label.
 *
 * @example
 * const props: SidebarButtonProps = { icon: <SearchIcon />, children: 'Search' }
 * const view = <SidebarButton {...props} />
 */
export interface SidebarButtonProps
  extends ComponentProps<'button'>, Pick<ButtonProps, 'command' | 'commandFor'> {
  /**
   * Icon or small Avatar before the label. Hide it from screen readers. It is
   * all that shows in the bar of a narrow space, and in a collapsed Sidebar.
   *
   * @example
   * const view = <SidebarButton icon={<SearchIcon />}>Search</SidebarButton>
   */
  readonly icon: ReactNode
}

/**
 * Renders a button that looks like the links of a Sidebar, for what is not a
 * page: the search in its `actions`, or the account in its `footer`.
 *
 * @param props - Native button attributes, the icon and the dialog to open.
 *
 * @example
 * const view = (
 *   <Sidebar
 *     brand={<a href="/">Studio</a>}
 *     actions={
 *       <SidebarButton icon={<SearchIcon />} command="show-modal" commandFor="search">
 *         Search
 *       </SidebarButton>
 *     }
 *   />
 * )
 */
export function SidebarButton({
  icon,
  command,
  commandFor,
  className,
  children,
  ...props
}: SidebarButtonProps) {
  return (
    <button
      type="button"
      className={joinClassNames(link.root, styles.button, className)}
      {...{ command, commandfor: commandFor }}
      {...props}>
      {icon}
      <span className={joinClassNames(link.label, styles.label)}>{children}</span>
    </button>
  )
}
