import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Animate.module.css'

/**
 * Props for the Animate component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: AnimateProps = { children: 'Lisbon' }
 * const view = <Animate {...props} />
 */
export interface AnimateProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `li` inside a list. Defaults to `div`.
   *
   * @example
   * const view = <Grid as="ul"><Animate as="li">Lisbon</Animate></Grid>
   */
  readonly as?: 'div' | 'li'
}

/**
 * Renders content that fades in and rises a little as it scrolls into view.
 * It follows the scroll in CSS alone, so it sends no JavaScript and goes
 * back when the page does. What is in view from the start does not move.
 *
 * Without scroll-driven animations, with reduced motion and on paper the
 * content is simply there. For content that has to load, use Reveal.
 *
 * @param props - Native `div` attributes and the element.
 *
 * @example
 * const view = (
 *   <Animate>
 *     <Section title="Pricing">{plans}</Section>
 *   </Animate>
 * )
 */
export function Animate({ as = 'div', className, ...props }: AnimateProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return <Element className={joinClassNames(styles.root, className)} {...props} />
}
