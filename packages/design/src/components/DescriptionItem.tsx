import { type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './DescriptionList.module.css'

/**
 * Props for the DescriptionItem component, extending the native `div`
 * attributes, including `ref`. They go to the element around the pair.
 *
 * @example
 * const props: DescriptionItemProps = { term: 'Plan', children: 'Team' }
 * const view = <DescriptionItem {...props} />
 */
export interface DescriptionItemProps extends ComponentProps<'div'> {
  /**
   * What the value is.
   *
   * @example
   * const view = <DescriptionItem term="Plan">Team</DescriptionItem>
   */
  readonly term: ReactNode

  /**
   * The value: a text, or anything else, such as a Badge. A number can
   * have a Trend after it.
   *
   * @example
   * const view = <DescriptionItem term="State"><Badge>Active</Badge></DescriptionItem>
   */
  readonly children: ReactNode
}

/**
 * Renders a term of a DescriptionList with its value.
 *
 * @param props - Native `div` attributes, the term and the value.
 *
 * @example
 * const view = <DescriptionItem term="Plan">Team</DescriptionItem>
 */
export function DescriptionItem({ term, className, children, ...props }: DescriptionItemProps) {
  return (
    <div className={joinClassNames(styles.item, className)} {...props}>
      <dt className={styles.term}>{term}</dt>
      <dd className={styles.value}>{children}</dd>
    </div>
  )
}
