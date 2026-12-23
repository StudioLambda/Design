import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Badge.module.css'

/**
 * Props for the Badge component, extending the native span
 * attributes, including `ref`.
 *
 * @example
 * const props: BadgeProps = { variant: 'solid', children: 'New' }
 * const view = <Badge {...props} />
 */
export interface BadgeProps extends ComponentProps<'span'> {
  /**
   * Use `soft` for a label and `solid` for the ones that stand out in a
   * set. `warning` and `danger` add a color to a state that needs care
   * or has failed. Defaults to `soft`.
   *
   * @example
   * const view = <Badge variant="solid">New</Badge>
   */
  readonly variant?: 'soft' | 'solid' | 'warning' | 'danger'
}

/**
 * Renders a short label. It cannot be pressed, and the difference
 * between variants is only visual, so the text has to carry the meaning.
 * It takes its own place in the layout. To mark the corner of an element,
 * such as a button with unread messages, use Indicator.
 *
 * @param props - Native span attributes and the variant.
 *
 * @example
 * const view = <Badge>Beta</Badge>
 */
export function Badge({ variant = 'soft', className, ...props }: BadgeProps) {
  return (
    <span className={joinClassNames(styles.root, className)} data-variant={variant} {...props} />
  )
}
