import { type ComponentProps } from 'react'
import { Icon } from 'design:components/Icon'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Trend.module.css'

/**
 * Props for the Trend component, extending the native span attributes,
 * including `ref`. The size of the change goes in `children`.
 *
 * @example
 * const props: TrendProps = { direction: 'up', children: '12%' }
 * const view = <Trend {...props} />
 */
export interface TrendProps extends ComponentProps<'span'> {
  /**
   * Which way the number went. It says nothing about whether that is good.
   *
   * @example
   * const view = <Trend direction="down">3%</Trend>
   */
  readonly direction: 'up' | 'down'

  /**
   * The direction in words, for screen readers. Defaults to `Up` or
   * `Down`.
   *
   * @example
   * const view = <Trend direction="up" directionLabel="Puja">12%</Trend>
   */
  readonly directionLabel?: string

  /**
   * Which side of the text the arrow is on. Defaults to `end`, which is
   * the right in a language that reads from left to right.
   *
   * @example
   * const view = <Trend direction="up" iconPosition="start">12%</Trend>
   */
  readonly iconPosition?: 'start' | 'end'
}

/**
 * Renders how a number changed, with an arrow. It is text, so it goes
 * after the number in a DescriptionItem, or in the cell of a table.
 *
 * @param props - Native span attributes and the direction.
 *
 * @example
 * const view = <Trend direction="up">12%</Trend>
 */
export function Trend({
  direction,
  directionLabel = direction === 'up' ? 'Up' : 'Down',
  iconPosition = 'end',
  className,
  children,
  ...props
}: TrendProps) {
  const arrow = (
    <span role="img" aria-label={directionLabel} className={styles.arrow}>
      <Icon
        path={
          direction === 'up' ? 'M9 14.5v-11M4.5 8 9 3.5 13.5 8' : 'M9 3.5v11M4.5 10 9 14.5 13.5 10'
        }
      />
    </span>
  )

  return (
    <span className={joinClassNames(styles.root, className)} {...props}>
      {iconPosition === 'start' && <>{arrow} </>}
      {children}
      {iconPosition === 'end' && <> {arrow}</>}
    </span>
  )
}
