import { type ComponentProps, type ReactNode } from 'react'
import { type ContainerProps } from 'design:components/Container'
import { joinClassNames } from 'design:joinClassNames'
import { toSpace, toVariables, type Responsive, type Space } from 'design:responsive'
import responsive from './Responsive.module.css'
import styles from './AppShell.module.css'

/**
 * Props for the AppShell component, extending the native `div`
 * attributes, including `ref`. Its children are the page.
 *
 * @example
 * const props: AppShellProps = { navbar: <Header />, children: 'Projects' }
 * const view = <AppShell {...props} />
 */
export interface AppShellProps extends ComponentProps<'div'> {
  /**
   * The bar at the top, a Header. It stays in view.
   *
   * @example
   * const view = <AppShell navbar={<Header brand={<a href="/">Studio</a>} />} />
   */
  readonly navbar?: ReactNode

  /**
   * The navigation at the side, a Sidebar. It stays in view, and under
   * 32rem it becomes a button that opens it as a sheet.
   *
   * @example
   * const view = (
   *   <AppShell
   *     sidebar={
   *       <Sidebar>
   *         <SidebarGroup />
   *       </Sidebar>
   *     }
   *   />
   * )
   */
  readonly sidebar?: ReactNode

  /**
   * What goes with the page, such as its contents or details. It stays
   * in view beside the page from 56rem, and goes below it under that.
   *
   * @example
   * const view = <AppShell aside={<Text>Last edited today</Text>} />
   */
  readonly aside?: ReactNode

  /**
   * What closes the page, at the bottom of the window or lower.
   *
   * @example
   * const view = <AppShell footer={<Text size="small">Studio Lambda</Text>} />
   */
  readonly footer?: ReactNode

  /**
   * Space between the bar, the page and the footer, from the space tokens.
   * A landing page wants more than an app. Defaults to `large`.
   *
   * @example
   * const view = <AppShell gap="huge" navbar={<Header />}>Mendry</AppShell>
   */
  readonly gap?: Responsive<Space>

  /**
   * The most room the page takes, with the sidebar in it, as the `size` of a
   * Container. Use `app` with a Sidebar, and give the Header the same `width`
   * to have it in line. Defaults to `full`.
   *
   * @example
   * const view = (
   *   <AppShell width="app" navbar={<Header width="app" />}>
   *     Projects
   *   </AppShell>
   * )
   */
  readonly width?: ContainerProps['size']

  /**
   * What the page is made of. On the `floor` it is recessed, so a Table or a
   * Box with the surface `panel` rises from it with a light shadow. Use it
   * for an app with several of them on a page, and leave titles and the main
   * numbers straight on it. A `nested` shell has none. Defaults to the plain
   * page.
   *
   * @example
   * const view = (
   *   <AppShell surface="floor">
   *     <Box surface="panel">Nights booked</Box>
   *   </AppShell>
   * )
   */
  readonly surface?: 'floor'

  /**
   * Puts the shell inside a page or another shell, such as settings with
   * a Sidebar of their own. The content is then a `<div>`, because a page
   * has one `<main>`, and the shell is as tall as what it holds. Defaults
   * to `false`.
   *
   * @example
   * const view = <AppShell nested sidebar={<Sidebar label="Settings" />}>Profile</AppShell>
   */
  readonly nested?: boolean
}

/**
 * Renders the frame of an app: a bar, a navigation, the page in a
 * `<main>`, a panel beside it and a footer. Any of them can be missing.
 *
 * The page is what scrolls, so the browser keeps its position between
 * pages, and the rest stays in view. Everything follows the width of
 * the shell and not of the window. It sets the margins at the sides of
 * the screen, so a Container inside it adds none.
 *
 * @param props - Native `div` attributes and what goes in each place.
 *
 * @example
 * const view = (
 *   <AppShell
 *     navbar={<Header brand={<a href="/">Studio</a>} />}
 *     sidebar={
 *       <Sidebar>
 *         <SidebarGroup>
 *           <NavigationLink href="/projects/" aria-current="page">
 *             Projects
 *           </NavigationLink>
 *         </SidebarGroup>
 *       </Sidebar>
 *     }>
 *     <Section level={1} title="Projects" />
 *   </AppShell>
 * )
 */
export function AppShell({
  navbar,
  sidebar,
  aside,
  footer,
  gap = 'large',
  width = 'full',
  surface,
  nested = false,
  className,
  style,
  children,
  ...props
}: AppShellProps) {
  const Main = nested ? 'div' : 'main'

  return (
    <div
      className={joinClassNames(styles.root, responsive.root, className)}
      data-nested={nested || undefined}
      data-width={width}
      data-surface={surface}
      style={{ ...toVariables('gap', gap, toSpace), ...style }}
      {...props}>
      {navbar}
      <div className={styles.columns}>
        {sidebar}
        <div className={styles.page}>
          <Main className={styles.main}>{children}</Main>
          {aside !== undefined && <aside className={styles.aside}>{aside}</aside>}
        </div>
      </div>
      {footer !== undefined && <footer>{footer}</footer>}
    </div>
  )
}
