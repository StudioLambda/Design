import { type ComponentProps, type ReactNode } from 'react'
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
 * cannot stay in view beyond the end of its parent.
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
  className,
  children,
  ...props
}: HeaderProps) {
  return (
    <header className={joinClassNames(styles.root, className)} {...props}>
      <div className={styles.bar}>
        {brand !== undefined && <div className={styles.brand}>{brand}</div>}
        {children !== undefined && (
          <nav className={styles.navigation} aria-label={label}>
            <ul className={styles.list}>{children}</ul>
          </nav>
        )}
        {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      </div>
    </header>
  )
}
