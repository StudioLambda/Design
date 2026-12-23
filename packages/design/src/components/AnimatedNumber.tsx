'use client'

import { type ComponentProps } from 'react'
import { MotionConfig } from 'motion/react'
import { RollingText } from 'design:components/RollingText'
import { joinClassNames } from 'design:joinClassNames'
import { glide } from 'design:springs'
import styles from './AnimatedNumber.module.css'

/**
 * Props for the AnimatedNumber component, extending the native span
 * attributes, including `ref`.
 *
 * @example
 * const props: AnimatedNumberProps = { value: 29 }
 * const view = <AnimatedNumber {...props} />
 */
export interface AnimatedNumberProps extends Omit<ComponentProps<'span'>, 'children'> {
  /**
   * The number to show.
   *
   * @example
   * const view = <AnimatedNumber value={29} />
   */
  readonly value: number

  /**
   * How to write it, as `Intl.NumberFormat` takes it. Defaults to a plain
   * number.
   *
   * @example
   * const view = <AnimatedNumber value={29} format={{ style: 'currency', currency: 'EUR' }} />
   */
  readonly format?: Intl.NumberFormatOptions

  /**
   * Language of the number. The server cannot know the one of the visitor,
   * so it defaults to `en`.
   *
   * @example
   * const view = <AnimatedNumber value={1240} locale="ca" />
   */
  readonly locale?: string
}

/**
 * Renders a number whose digits roll when it changes: up when it rises and
 * down when it falls. Those that stay the same do not move. It takes the
 * size and the weight of the text around it, and does not animate at first.
 *
 * Screen readers get the plain number. The change is not announced, so
 * where it matters put it in an `aria-live` region.
 *
 * @param props - Native span attributes, the number and its format.
 *
 * @example
 * const view = <AnimatedNumber value={isYearly ? 24 : 29} />
 */
export function AnimatedNumber({
  value,
  format,
  locale = 'en',
  className,
  ...props
}: AnimatedNumberProps) {
  const text = new Intl.NumberFormat(locale, format).format(value)
  const characters = Array.from(text)

  return (
    <MotionConfig transition={glide} reducedMotion="user">
      <span className={joinClassNames(styles.root, className)} {...props}>
        <span className={styles.label}>{text}</span>
        <span className={styles.digits} aria-hidden="true">
          {/* Counted from the end, so that the units stay the units when there is one digit more. */}
          {characters.map((character, index) => (
            <RollingText key={characters.length - index} value={value} text={character} />
          ))}
        </span>
      </span>
    </MotionConfig>
  )
}
