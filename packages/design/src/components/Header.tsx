import { type ComponentProps, type ReactNode } from 'react'
import { HeaderNavigation } from 'design:components/HeaderNavigation'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Header.module.css'

/**
 * Props for the Header component, extending the native `header`
 * attributes, including `ref`.
 *
 * @example
 * const props: HeaderProps = {
 *   brand: <a href="/">Studio</a>,
 *   children: <NavigationLink href="/work/">Work</NavigationLink>,
 * }
 * const view = <Header {...props} />
 */
export interface HeaderProps extends ComponentProps<'header'> {
  /**
   * The name or logo of the app, at the start. Usually a link home, as
   * tall as a target.
   *
   * @example
   * const view = <Header brand={<a href="/">Studio</a>} />
   */
  readonly brand?: ReactNode

  /**
   * Buttons at the end, such as search or sign in.
   *
   * @example
   * const view = <Header actions={<Button>Sign in</Button>} />
   */
  readonly actions?: ReactNode

  /**
   * Name of the navigation for screen readers. Defaults to `Main`.
   *
   * @example
   * const view = <Header label="Principal" />
   */
  readonly label?: string

  /**
   * The edge of the screen it stays at. At the `bottom` it is as wide as
   * what is in it, in the middle and above the home indicator of a
   * phone. It then goes last in the element that holds the page.
   * Defaults to `top`.
   *
   * @example
   * const view = (
   *   <Header placement="bottom">
   *     <NavigationLink href="/work/">Work</NavigationLink>
   *   </Header>
   * )
   */
  readonly placement?: 'top' | 'bottom'

  /**
   * Name of the bar in a view transition, such as one between two pages.
   * The bar then keeps its place while the pages change. Set it here and
   * not in `style`: on the element around the bar, it takes the blur away.
   * Defaults to none.
   *
   * @example
   * const view = <Header viewTransitionName="bar" />
   */
  readonly viewTransitionName?: string

  /**
   * The main navigation, made of NavigationLink elements.
   *
   * @example
   * const view = (
   *   <Header>
   *     <NavigationLink href="/work/">Work</NavigationLink>
   *   </Header>
   * )
   */
  readonly children?: ReactNode
}

/**
 * Renders the bar of an app, on glass, which stays in view while its
 * parent scrolls. Put it directly in the element that holds the page: it
 * cannot stay in view beyond the end of its parent. At the bottom, that
 * element also has to be as tall as the screen, and a flex column then
 * keeps the bar at the edge on a short page.
 *
 * The highlight slides to the link with `aria-current="page"` when that
 * changes, as long as the Header stays on the page. On a page with
 * sections, use `aria-current="location"` on the link of the one in view. The bar renders on the
 * server, and only the navigation ships JavaScript.
 *
 * In a narrow container the navigation takes its own row. Links that do
 * not fit scroll sideways, so all of them stay reachable.
 *
 * @param props - Native `header` attributes and what goes in the bar.
 *
 * @example
 * const view = (
 *   <Header brand={<a href="/">Studio</a>} actions={<Button>Sign in</Button>}>
 *     <NavigationLink href="/work/" aria-current="page">
 *       Work
 *     </NavigationLink>
 *     <NavigationLink href="/about/">About</NavigationLink>
 *   </Header>
 * )
 */
export function Header({
  brand,
  actions,
  label = 'Main',
  placement = 'top',
  viewTransitionName,
  className,
  children,
  ...props
}: HeaderProps) {
  return (
    <header
      className={joinClassNames(styles.root, className)}
      data-placement={placement}
      {...props}>
      <div className={styles.bar} style={{ viewTransitionName }}>
        {brand !== undefined && <div className={styles.brand}>{brand}</div>}
        {children !== undefined && <HeaderNavigation label={label}>{children}</HeaderNavigation>}
        {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      </div>
    </header>
  )
}
