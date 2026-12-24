import { type ComponentProps, type ReactNode } from 'react'
import { NavigationMark } from 'design:components/NavigationMark'
import { joinClassNames } from 'design:joinClassNames'
import styles from './NavigationLink.module.css'

/**
 * Props for the NavigationLink component, extending the native anchor
 * attributes, including `ref`. Mark the current page with
 * `aria-current="page"`.
 *
 * @example
 * const props: NavigationLinkProps = { href: '/work/', 'aria-current': 'page', children: 'Work' }
 * const view = <NavigationLink {...props} />
 */
export interface NavigationLinkProps extends ComponentProps<'a'> {
  /**
   * Icon before the label. Hide it from screen readers. Use icons on
   * every link of a group or on none, so that the labels line up. A
   * Sidebar that collapses shows only the icons, so there each link
   * needs one.
   *
   * @example
   * const view = (
   *   <NavigationLink href="/projects/" icon={<FolderIcon />}>
   *     Projects
   *   </NavigationLink>
   * )
   */
  readonly icon?: ReactNode

  /**
   * The `id` of the part of this page that the link stands for. While the
   * visitor scrolls, a faint fill in the Header moves from link to link
   * along with those parts. Give them to the links in the order of the
   * page. Outside a Header it does nothing. Defaults to none.
   *
   * @example
   * const view = (
   *   <NavigationLink href="/work/" section="work">
   *     Work
   *   </NavigationLink>
   * )
   */
  readonly section?: string | undefined
}

/**
 * Renders a link of the main navigation, as an item of the list around
 * it: that of a Header or of a SidebarGroup, which decide how it looks. In a
 * Header, the highlight behind the current page slides from the last one.
 *
 * @param props - Native anchor attributes, the icon and the section.
 *
 * @example
 * const view = (
 *   <Header>
 *     <NavigationLink href="/work/" aria-current="page">
 *       Work
 *     </NavigationLink>
 *   </Header>
 * )
 */
export function NavigationLink({
  icon,
  section,
  className,
  children,
  ...props
}: NavigationLinkProps) {
  const current = props['aria-current']

  return (
    <li>
      <a className={joinClassNames(styles.root, className)} data-section={section} {...props}>
        {(current === 'page' || current === 'location') && <NavigationMark />}
        {icon}
        <span className={styles.label}>{children}</span>
      </a>
    </li>
  )
}
