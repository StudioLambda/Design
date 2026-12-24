import { type ComponentProps, type CSSProperties } from 'react'
import { Icon } from 'design:components/Icon'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Pagination.module.css'

/**
 * Props for the Pagination component, extending the native `nav`
 * attributes, including `ref`. It has no `children`.
 *
 * @example
 * const props: PaginationProps = { page: 3, total: 12, href: '/blog/?page={page}' }
 * const view = <Pagination {...props} />
 */
export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /**
   * How large its links are: 32px for `small`, such as below a table in a
   * card, 44px for `medium` and 52px for `large`. On a touch screen a small
   * one stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Pagination size="small" page={2} total={9} href="/huts/?page={page}" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The current page. The first one is 1.
   *
   * @example
   * const view = <Pagination page={3} total={12} href="/blog/?page={page}" />
   */
  readonly page: number

  /**
   * How many pages there are, at least 1.
   *
   * @example
   * const view = <Pagination page={3} total={12} href="/blog/?page={page}" />
   */
  readonly total: number

  /**
   * Address of any page, with `{page}` where its number goes. It is
   * text and not a function, so a server component can pass it. Page 1
   * follows the pattern too, so its address has to work.
   *
   * @example
   * const view = <Pagination page={3} total={12} href="/blog/{page}/" />
   */
  readonly href: `${string}{page}${string}`
}

/**
 * Decides which pages have a link. Past seven pages the answer always
 * has seven slots, so the controls stay in place from page to page. A
 * gap always stands for two pages or more.
 *
 * @param page - The current page, from 1.
 * @param total - How many pages there are.
 * @returns The number in each slot, or `null` for a gap.
 *
 * @example
 * getPageSlots(6, 12) // [1, null, 5, 6, 7, null, 12]
 */
export function getPageSlots(page: number, total: number): readonly (number | null)[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  if (page <= 4) {
    return [1, 2, 3, 4, 5, null, total]
  }

  if (page >= total - 3) {
    return [1, null, total - 4, total - 3, total - 2, total - 1, total]
  }

  return [1, null, page - 1, page, page + 1, null, total]
}

/**
 * Renders links to the first page, the last one, those around the
 * current one, and the previous and next. They are plain links, so they
 * work without JavaScript and each page has an address.
 *
 * In a narrow container the numbers give way to `Page 3 of 12`. At
 * either end, the link that leads nowhere stays in place, unavailable.
 *
 * It is named `Pagination` for screen readers. Give two on one page
 * different names with `aria-label`.
 *
 * @param props - Native `nav` attributes, the pages and their address.
 *
 * @example
 * const view = <Pagination page={3} total={12} href="/blog/?page={page}" />
 */
export function Pagination({
  size = 'medium',
  page,
  total,
  href,
  className,
  style,
  ...props
}: PaginationProps) {
  function toHref(target: number) {
    return href.replaceAll('{page}', String(target))
  }

  return (
    <nav
      aria-label="Pagination"
      data-size={size}
      className={joinClassNames(styles.root, className)}
      // Slots are as wide as the longest number, so all of them are equal.
      style={{ '--_digits': String(total).length, ...style } as CSSProperties}
      {...props}>
      <ul className={styles.list}>
        <li className={styles.step}>
          <StepLink
            label="Previous page"
            path="m11 4-5 5 5 5"
            href={page > 1 ? toHref(page - 1) : undefined}
          />
        </li>
        <li className={styles.status}>
          Page {page} of {total}
        </li>
        {getPageSlots(page, total).map((slot, index) =>
          slot === null ? (
            <li key={index} className={styles.slot} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={index} className={styles.slot}>
              <a
                className={styles.link}
                href={toHref(slot)}
                aria-label={`Page ${slot}`}
                aria-current={slot === page ? 'page' : undefined}>
                {slot}
              </a>
            </li>
          )
        )}
        <li className={styles.step}>
          <StepLink
            label="Next page"
            path="m7 4 5 5-5 5"
            href={page < total ? toHref(page + 1) : undefined}
          />
        </li>
      </ul>
    </nav>
  )
}

/**
 * Renders the link to the previous or the next page. Without an `href`
 * it is an unavailable link, which cannot take focus.
 */
function StepLink({ label, path, href }: StepLinkProps) {
  return (
    <a
      className={styles.link}
      href={href}
      aria-label={label}
      {...(href === undefined && { 'role': 'link', 'aria-disabled': true })}>
      <Icon path={path} />
    </a>
  )
}

/**
 * Props for the StepLink component.
 */
interface StepLinkProps {
  /**
   * Accessible name of the link, which shows only an icon.
   */
  readonly label: string

  /**
   * Shape of the icon, drawn for left to right.
   */
  readonly path: string

  /**
   * Where it leads, or `undefined` at the end of the pages.
   */
  readonly href: string | undefined
}
