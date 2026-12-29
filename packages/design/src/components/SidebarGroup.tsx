import { useId, type ComponentProps, type ReactNode } from 'react'
import { Icon } from 'design:components/Icon'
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

  /**
   * Lets the visitor open and close the group by its label, and says how it
   * starts. For a Sidebar with more links than fit: start the group of the
   * current page `open`, and the others `closed`. It needs a `label`, and
   * does not go with a SidebarToggle. Defaults to a group that is always
   * open.
   *
   * @example
   * const view = <SidebarGroup label="Work" collapsible="closed" />
   */
  readonly collapsible?: 'open' | 'closed'
}

/**
 * Renders links that belong together, in a Sidebar or in the footer of a
 * page. The title is not a heading, so it stays out of the outline of the
 * page.
 *
 * A collapsible one is a native `<details>`, so it works with no JavaScript,
 * and find in page opens it.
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
export function SidebarGroup({
  label,
  collapsible,
  className,
  children,
  ...props
}: SidebarGroupProps) {
  const labelId = useId()

  if (collapsible !== undefined) {
    return (
      <div className={joinClassNames(styles.group, className)} data-collapsible {...props}>
        <details className={styles.details} open={collapsible === 'open'}>
          <summary className={styles.summary}>
            <span id={labelId}>{label}</span>
            <span className={styles.chevron}>
              <Icon path="m7 4.5 4.5 4.5L7 13.5" />
            </span>
          </summary>
          <ul className={styles.list} aria-labelledby={labelId}>
            {children}
          </ul>
        </details>
      </div>
    )
  }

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
