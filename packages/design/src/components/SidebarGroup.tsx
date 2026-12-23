import { useId, type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Sidebar.module.css'

/**
 * Props for the SidebarGroup component, extending the native `div`
 * attributes, including `ref`. Its children are NavigationLink elements.
 *
 * @example
 * const props: SidebarGroupProps = {
 *   label: 'Work',
 *   children: <NavigationLink href="/projects/">Projects</NavigationLink>,
 * }
 * const view = <SidebarGroup {...props} />
 */
export interface SidebarGroupProps extends ComponentProps<'div'> {
  /**
   * Title of the group, which also names its list. Leave it out for
   * links that need no title, such as the first ones.
   *
   * @example
   * const view = <SidebarGroup label="Work" />
   */
  readonly label?: ReactNode
}

/**
 * Renders links that belong together, in a Sidebar or in the footer of a
 * page. The title is not a heading, so it stays out of the outline of the
 * page.
 *
 * @param props - Native `div` attributes and the title.
 *
 * @example
 * const view = (
 *   <SidebarGroup label="Work">
 *     <NavigationLink href="/projects/">Projects</NavigationLink>
 *   </SidebarGroup>
 * )
 */
export function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const labelId = useId()

  return (
    <div className={joinClassNames(styles.group, className)} {...props}>
      {label !== undefined && (
        <p id={labelId} className={styles.title}>
          {label}
        </p>
      )}
      <ul className={styles.list} aria-labelledby={label === undefined ? undefined : labelId}>
        {children}
      </ul>
    </div>
  )
}
