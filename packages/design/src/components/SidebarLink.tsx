import { type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Sidebar.module.css'

/**
 * Props for the SidebarLink component, extending the native anchor
 * attributes, including `ref`. Mark the current page with
 * `aria-current="page"`.
 *
 * @example
 * const props: SidebarLinkProps = { href: '/projects/', children: 'Projects' }
 * const view = <SidebarLink {...props} />
 */
export interface SidebarLinkProps extends ComponentProps<'a'> {
  /**
   * Icon before the label. Hide it from screen readers. In a group, use
   * icons on every link or on none, so that the labels line up.
   *
   * @example
   * const view = (
   *   <SidebarLink href="/projects/" icon={<FolderIcon />}>
   *     Projects
   *   </SidebarLink>
   * )
   */
  readonly icon?: ReactNode
}

/**
 * Renders a link of a SidebarGroup, as an item of its list.
 *
 * @param props - Native anchor attributes and the icon.
 *
 * @example
 * const view = (
 *   <SidebarLink href="/projects/" aria-current="page">
 *     Projects
 *   </SidebarLink>
 * )
 */
export function SidebarLink({ icon, className, children, ...props }: SidebarLinkProps) {
  return (
    <li>
      <a className={joinClassNames(styles.link, className)} {...props}>
        {icon}
        {children}
      </a>
    </li>
  )
}
