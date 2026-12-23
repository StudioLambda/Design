import { type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './AccordionItem.module.css'

/**
 * Props for the AccordionItem component, extending the native details
 * attributes, including `ref`. Two of those matter here: `open` shows
 * the content from the start, and items that share a `name` close each
 * other, so that only one is open at a time.
 *
 * @example
 * const props: AccordionItemProps = { summary: 'Shipping', children: 'Two to four days.' }
 * const view = <AccordionItem {...props} />
 */
export interface AccordionItemProps extends ComponentProps<'details'> {
  /**
   * What the item is about. It is always visible, and pressing it opens
   * or closes the item. It may hold a heading, but no link or button.
   *
   * @example
   * const view = <AccordionItem summary="Shipping">Two to four days.</AccordionItem>
   */
  readonly summary: ReactNode
}

/**
 * Renders a native details element, so the browser owns the keyboard,
 * the state and the grouping by `name`. Closed content stays in the
 * page: find in page searches it, and opens the item that has a match.
 *
 * The height is animated in browsers that can animate to `auto`. In the
 * others the item opens at once.
 *
 * @param props - Native details attributes and the summary.
 *
 * @example
 * const view = (
 *   <AccordionItem name="questions" summary="Shipping" open>
 *     Two to four days.
 *   </AccordionItem>
 * )
 */
export function AccordionItem({ summary, className, children, ...props }: AccordionItemProps) {
  return (
    <details className={joinClassNames(styles.root, className)} {...props}>
      <summary className={styles.summary}>
        {summary}
        <svg
          className={styles.icon}
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <path d="m4.5 7 4.5 4.5L13.5 7" />
        </svg>
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  )
}
