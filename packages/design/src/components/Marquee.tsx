import { type ComponentProps, type CSSProperties } from 'react'
import { Icon } from 'design:components/Icon'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Marquee.module.css'

/**
 * Props for the Marquee component, extending the native `div` attributes,
 * including `ref`. Each child is an `<li>`.
 *
 * @example
 * const props: MarqueeProps = { children: <li>Lisbon</li> }
 * const view = <Marquee {...props} />
 */
export interface MarqueeProps extends ComponentProps<'div'> {
  /**
   * How many seconds it takes to go around once. More items need more time
   * to move at the same speed. Defaults to 40.
   *
   * @example
   * const view = <Marquee duration={60}>{logos}</Marquee>
   */
  readonly duration?: number

  /**
   * Name of the button that stops it. Defaults to `Pause`.
   *
   * @example
   * const view = <Marquee pauseLabel="Atura">{logos}</Marquee>
   */
  readonly pauseLabel?: string
}

/**
 * Renders a row that moves sideways without an end, for things that nobody
 * has to read, such as logos. It rests under a pointer, and its button
 * stops it. The button is a native checkbox, so it all works without
 * JavaScript.
 *
 * With reduced motion, and while something in it has the keyboard focus, it
 * stands still and shows everything on as many lines as it needs.
 *
 * The children render twice, and the copy is hidden from everyone but the
 * eye. So give them no `id`.
 *
 * @param props - Native `div` attributes, the time and the label.
 *
 * @example
 * const view = (
 *   <Marquee>
 *     <li>Lisbon</li>
 *     <li>Porto</li>
 *   </Marquee>
 * )
 */
export function Marquee({
  duration = 40,
  pauseLabel = 'Pause',
  className,
  style,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={joinClassNames(styles.root, className)}
      style={{ '--_duration': `${duration}s`, ...style } as CSSProperties}
      {...props}>
      <div className={styles.track}>
        <ul className={styles.group}>{children}</ul>
        <ul className={styles.group} aria-hidden="true" inert>
          {children}
        </ul>
      </div>
      <span className={styles.control}>
        <input type="checkbox" className={styles.input} aria-label={pauseLabel} />
        <span className={styles.pause}>
          <Icon path="M6.5 4v10M11.5 4v10" />
        </span>
        <span className={styles.play}>
          <Icon path="M6 3.5v11L14.5 9 6 3.5Z" />
        </span>
      </span>
    </div>
  )
}
