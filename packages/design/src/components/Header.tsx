import { useId, type ComponentProps, type ReactNode } from 'react'
import { Button } from 'design:components/Button'
import { type ContainerProps } from 'design:components/Container'
import { HeaderNavigation } from 'design:components/HeaderNavigation'
import { HeaderViews } from 'design:components/HeaderViews'
import { Icon } from 'design:components/Icon'
import { PopoverAnchor } from 'design:components/PopoverAnchor'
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
   * tall as a target. An `<img>` gets its height here.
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
   * Name of a button that opens the navigation, such as `Menu`. With it,
   * the links go into a menu while the bar is narrower than 56rem, and are
   * in the bar when there is room. Use it when there are more links than a
   * phone fits. Defaults to none, and then the links stay in view.
   *
   * @example
   * const view = (
   *   <Header menu="Menu">
   *     <NavigationLink href="/work/">Work</NavigationLink>
   *   </Header>
   * )
   */
  readonly menu?: string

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
   * How roomy it is. A `large` one has bigger text and more space around
   * everything, for a site with a few links. It is as the `medium` one while
   * the bar is narrower than 56rem. A `small` one has smaller text and less
   * space, for a tool that needs its room. Its links stay at 44px. Defaults
   * to `medium`.
   *
   * @example
   * const view = <Header size="large" brand={<a href="/">Studio</a>} />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The most room it takes at the top: `reading`, `wide`, `app` or `full`.
   * Give it the `size` of the Container below, or the `width` of the AppShell
   * around, so that the brand and the actions are in line with the content.
   * Defaults to `wide`.
   *
   * @example
   * const view = <Header width="reading" brand={<a href="/">Studio</a>} />
   */
  readonly width?: ContainerProps['size']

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
   * Name of what the bar shows, for one that changes with the page, such
   * as links on most pages and the contents of an article on others. When
   * it changes, the bar glides to its new size, one content blurs into the
   * other, and the highlight goes from the current link to the HeaderMark
   * of the other view, or back. The name is also in `data-view`, on the
   * element around the contents. Defaults to none, and then new contents
   * replace the last ones at once.
   *
   * @example
   * const view = (
   *   <Header
   *     view={isArticle ? 'article' : 'links'}
   *     actions={isArticle && <Button popoverTarget="contents">Contents</Button>}>
   *     {!isArticle && <NavigationLink href="/work/">Work</NavigationLink>}
   *   </Header>
   * )
   */
  readonly view?: string | undefined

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
 * Tells whether there is something to render, so that a condition that does
 * not hold leaves no empty element.
 */
function hasContent(node: ReactNode) {
  return node !== undefined && node !== null && node !== false
}

/**
 * Renders the bar of an app, which stays in view while its parent scrolls.
 * At the start of the page it is part of the page, with no surface. Once it
 * sticks, glass appears around it, past the content on both sides, and what
 * is in the bar does not move. A browser that cannot tell when it sticks
 * always shows the glass.
 *
 * Leave at least 8px above it and at its sides, as AppShell does. The room
 * above cannot be padding of the element that scrolls: the bar would then
 * stick from the start.
 *
 * Put it directly in the element that holds the page: it cannot stay in view
 * beyond the end of its parent. At the bottom, that element also has to be as
 * tall as the screen, and a flex column then keeps the bar at the edge on a
 * short page.
 *
 * The highlight slides to the link with `aria-current="page"` when that
 * changes, as long as the Header stays on the page. On a page with
 * sections, give each link its `section`, and a fainter fill follows the scroll. The bar renders on
 * the server, and only the navigation and a `view` ship JavaScript.
 *
 * In a narrow container the navigation takes its own row. Links that do
 * not fit scroll sideways, so all of them stay reachable. With many of them,
 * set `menu`.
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
  menu,
  placement = 'top',
  size = 'medium',
  width = 'wide',
  viewTransitionName,
  view,
  className,
  children,
  ...props
}: HeaderProps) {
  // The last view stays for a moment, so each one has its own.
  const menuId = `${useId()}${view ?? ''}`
  const hasMenu = menu !== undefined && hasContent(children)
  const contents = (
    <>
      {hasContent(brand) && <div className={styles.brand}>{brand}</div>}
      {hasContent(children) && (
        <HeaderNavigation label={label} menuId={hasMenu ? menuId : undefined}>
          {children}
        </HeaderNavigation>
      )}
      {hasContent(actions) && <div className={styles.actions}>{actions}</div>}
      {hasMenu && (
        <>
          <Button
            variant="bare"
            className={styles.opener}
            label={menu}
            icon={<Icon path="M3 5h12M3 9h12M3 13h12" />}
            popoverTarget={menuId}
          />
          <PopoverAnchor id={menuId} />
        </>
      )}
    </>
  )
  const viewTransitionClass = size === 'large' ? `${styles.steady} ${styles.large}` : styles.steady
  const style = { viewTransitionName, viewTransitionClass }

  return (
    <header
      className={joinClassNames(styles.root, className)}
      data-placement={placement}
      data-size={size}
      data-width={placement === 'top' ? width : undefined}
      {...props}>
      {view === undefined ? (
        <div className={styles.bar} style={style}>
          <div className={styles.view}>{contents}</div>
        </div>
      ) : (
        <HeaderViews view={view} style={style}>
          {contents}
        </HeaderViews>
      )}
    </header>
  )
}
