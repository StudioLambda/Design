import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Link.module.css'

/**
 * Props for the Link component, extending the native anchor
 * attributes, including `ref`.
 *
 * @example
 * const props: LinkProps = { href: '/blog/', children: 'All posts' }
 * const view = <Link {...props} />
 */
export interface LinkProps extends ComponentProps<'a'> {
  /**
   * Use `inline` inside a line of text, and `standalone` for a link on
   * its own, which is heavier and tall enough to press. Defaults to
   * `inline`.
   *
   * @example
   * const view = <Link variant="standalone" href="/blog/">All posts</Link>
   */
  readonly variant?: 'inline' | 'standalone'
}

/**
 * Renders a native link in the color of the text around it. The
 * underline is what marks it, so it is always there.
 *
 * @param props - Native anchor attributes and the variant.
 *
 * @example
 * const view = <Link href="/blog/">the blog</Link>
 */
export function Link({ variant = 'inline', className, ...props }: LinkProps) {
  return <a className={joinClassNames(styles.root, className)} data-variant={variant} {...props} />
}
