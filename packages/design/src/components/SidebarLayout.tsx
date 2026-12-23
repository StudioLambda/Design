import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Sidebar.module.css'

/**
 * Props for the SidebarLayout component: the native `div` attributes,
 * including `ref`. Its children are a Sidebar and one element with the
 * page, in that order.
 *
 * @example
 * const props: SidebarLayoutProps = { children: [<Sidebar key="nav" />, <main key="page" />] }
 * const view = <SidebarLayout {...props} />
 */
export interface SidebarLayoutProps extends ComponentProps<'div'> {}

/**
 * Renders a Sidebar beside the page. Its own width decides whether the
 * sidebar stands in place or opens as a sheet, so a Sidebar needs one
 * around it.
 *
 * @param props - Native `div` attributes, with the sidebar and the page.
 *
 * @example
 * const view = (
 *   <SidebarLayout>
 *     <Sidebar>
 *       <SidebarGroup>
 *         <SidebarLink href="/">Home</SidebarLink>
 *       </SidebarGroup>
 *     </Sidebar>
 *     <main>Welcome</main>
 *   </SidebarLayout>
 * )
 */
export function SidebarLayout({ className, children, ...props }: SidebarLayoutProps) {
  return (
    <div className={joinClassNames(styles.layout, className)} {...props}>
      <div className={styles.columns}>{children}</div>
    </div>
  )
}
