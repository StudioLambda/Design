import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './DescriptionList.module.css'

/**
 * Props for the DescriptionList component, extending the native `<dl>`
 * attributes, including `ref`. Each child is a DescriptionItem.
 *
 * @example
 * const props: DescriptionListProps = { variant: 'stats' }
 * const view = <DescriptionList {...props} />
 */
export interface DescriptionListProps extends ComponentProps<'dl'> {
  /**
   * Use `rows` for the details of one thing, and `stats` for a few
   * numbers to see at a glance, which are large and side by side. Defaults
   * to `rows`.
   *
   * @example
   * const view = (
   *   <DescriptionList variant="stats">
   *     <DescriptionItem term="Visitors">12,480</DescriptionItem>
   *   </DescriptionList>
   * )
   */
  readonly variant?: 'rows' | 'stats'

  /**
   * How large it is. In `stats`, use `large` for the main numbers of a
   * page, which have a faint line between them, `medium` for those inside a
   * card, and `small` for those of a row or a narrow panel. In `rows` it sets
   * the text and the space. Defaults to `medium`.
   *
   * @example
   * const view = (
   *   <DescriptionList variant="stats" size="large">
   *     <DescriptionItem term="Visitors" description="940 today">12,480</DescriptionItem>
   *   </DescriptionList>
   * )
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Renders terms and their values. In rows, each value is beside its term
 * when the list is at least 22rem wide, and below it when it is not. The
 * list fills its parent.
 *
 * @param props - Native `<dl>` attributes, the variant and the size.
 *
 * @example
 * const view = (
 *   <DescriptionList>
 *     <DescriptionItem term="Plan">Team</DescriptionItem>
 *     <DescriptionItem term="Renews">1 March</DescriptionItem>
 *   </DescriptionList>
 * )
 */
export function DescriptionList({
  variant = 'rows',
  size = 'medium',
  className,
  ...props
}: DescriptionListProps) {
  return (
    <dl
      className={joinClassNames(styles.root, className)}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  )
}
