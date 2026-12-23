import { type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Breadcrumbs.module.css'

/**
 * One step of the path in Breadcrumbs.
 *
 * @example
 * const item: BreadcrumbsItem = { label: 'Projects', href: '/projects/' }
 */
export interface BreadcrumbsItem {
  /**
   * Name of the page.
   *
   * @example
   * const item: BreadcrumbsItem = { label: 'Projects', href: '/projects/' }
   */
  readonly label: ReactNode

  /**
   * Address of the page. A step without one is plain text, for a level
   * that has no page. The last item ignores it, because the reader is
   * already there.
   *
   * @example
   * const item: BreadcrumbsItem = { label: 'Archive' }
   */
  readonly href?: string
}

/**
 * Props for the Breadcrumbs component, extending the native `nav`
 * attributes, including `ref`. The items take the place of `children`.
 *
 * @example
 * const props: BreadcrumbsProps = {
 *   items: [{ label: 'Projects', href: '/projects/' }, { label: 'Query' }],
 * }
 * const view = <Breadcrumbs {...props} />
 */
export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /**
   * The path from the first page to the current one, in that order. The
   * last item is the current page.
   *
   * @example
   * const view = (
   *   <Breadcrumbs items={[{ label: 'Projects', href: '/projects/' }, { label: 'Query' }]} />
   * )
   */
  readonly items: readonly BreadcrumbsItem[]
}

/**
 * Renders the path to the current page. It takes data and not parts, so
 * the separators and the current page cannot be set wrongly.
 *
 * In a narrow container the steps between the first page and the parent
 * become an ellipsis, and names that still do not fit are cut. Every
 * hidden step can be reached from the parent page.
 *
 * It is named `Breadcrumbs` for screen readers. Pass `aria-label` to
 * translate that.
 *
 * @param props - Native `nav` attributes and the path.
 *
 * @example
 * const view = (
 *   <Breadcrumbs items={[{ label: 'Projects', href: '/projects/' }, { label: 'Query' }]} />
 * )
 */
export function Breadcrumbs({ items, className, ...props }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumbs" className={joinClassNames(styles.root, className)} {...props}>
      <ol className={styles.list}>
        {items.map(function ({ label, href }, index) {
          const isCurrent = index === items.length - 1

          return (
            <li key={index} className={styles.item}>
              {href === undefined || isCurrent ? (
                <span className={styles.label} aria-current={isCurrent ? 'page' : undefined}>
                  {label}
                </span>
              ) : (
                <a className={styles.label} href={href}>
                  {label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
