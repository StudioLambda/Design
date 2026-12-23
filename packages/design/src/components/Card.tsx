import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Card.module.css'

/**
 * Props for the Card component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: CardProps = { as: 'article', children: 'Lambda Query' }
 * const view = <Card {...props} />
 */
export interface CardProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `article` when the content makes sense on its
   * own, `section` when it has a heading, and `li` inside a list.
   * Defaults to `div`.
   *
   * @example
   * const view = <Card as="article">Lambda Query</Card>
   */
  readonly as?: 'div' | 'article' | 'section' | 'li'

  /**
   * Use `raised` to lift content off the page, and `flat` for a quieter
   * group. Defaults to `raised`.
   *
   * @example
   * const view = <Card variant="flat">Needs Go 1.27</Card>
   */
  readonly variant?: 'raised' | 'flat'
}

/**
 * Renders a surface that holds related content. Separate things inside
 * it with space, because a card inside a card reads as noise.
 *
 * @param props - Native `div` attributes, element and variant.
 *
 * @example
 * const view = <Card>Lambda Query</Card>
 */
export function Card({ as = 'div', variant = 'raised', className, ...props }: CardProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element className={joinClassNames(styles.root, className)} data-variant={variant} {...props} />
  )
}
