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

  /**
   * What puts the value in context, in a quiet line below it: a text, or a
   * Trend and what it compares with. Defaults to nothing.
   *
   * @example
   * const view = (
   *   <DescriptionItem term="Beds taken" description="46 free">80%</DescriptionItem>
   * )
   */
  readonly description?: ReactNode
}

/**
 * Renders a term of a DescriptionList with its value.
 *
 * @param props - Native `div` attributes, the term, the value and its context.
 *
 * @example
 * const view = <DescriptionItem term="Plan">Team</DescriptionItem>
 */
export function DescriptionItem({
  term,
  description,
  className,
  children,
  ...props
}: DescriptionItemProps) {
  return (
    <div className={joinClassNames(styles.item, className)} {...props}>
      <dt className={styles.term}>{term}</dt>
      <dd className={styles.value}>{children}</dd>
      {description !== undefined && <dd className={styles.description}>{description}</dd>}
    </div>
  )
}
