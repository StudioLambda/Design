import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Header.module.css'

/**
 * Props for the HeaderLink component: the native anchor attributes,
 * including `ref`. Mark the current page with `aria-current="page"`.
 *
 * @example
 * const props: HeaderLinkProps = { href: '/work/', 'aria-current': 'page', children: 'Work' }
 * const view = <HeaderLink {...props} />
 */
export interface HeaderLinkProps extends ComponentProps<'a'> {}

/**
 * Renders a link of the navigation in a Header, as an item of its list.
 *
 * @param props - Native anchor attributes.
 *
 * @example
 * const view = (
 *   <HeaderLink href="/work/" aria-current="page">
 *     Work
 *   </HeaderLink>
 * )
 */
export function HeaderLink({ className, ...props }: HeaderLinkProps) {
  return (
    <li className={styles.item}>
      <a className={joinClassNames(styles.link, className)} {...props} />
    </li>
  )
}
