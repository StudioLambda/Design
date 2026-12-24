import { type ComponentProps, type CSSProperties } from 'react'
import { Spinner } from 'design:components/Spinner'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Progress.module.css'

/**
 * Props for the Progress component, extending the native `span`
 * attributes, including `ref`. It draws its own content, so `children`
 * are not taken.
 *
 * @example
 * const props: ProgressProps = { label: 'Uploading', value: 0.4 }
 * const view = <Progress {...props} />
 */
export interface ProgressProps extends Omit<ComponentProps<'span'>, 'children'> {
  /**
   * How thick the bar is: 4px, 6px or 10px. A ring is as large as the text
   * around it, so it changes nothing there. Defaults to `medium`.
   *
   * @example
   * const view = <Progress size="large" label="Beds taken" value={0.8} />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * What is under way, for screen readers. It is not shown.
   *
   * @example
   * const view = <Progress label="Uploading" value={0.4} />
   */
  readonly label: string

  /**
   * How far it is, from 0 to 1. Leave it out while that is not known, and
   * it only says that something is under way.
   *
   * @example
   * const view = <Progress label="Uploading" value={sent / total} />
   */
  readonly value?: number | undefined

  /**
   * A `bar` as wide as its parent, or a `ring` as large as the text around
   * it. Defaults to `bar`.
   *
   * @example
   * const view = <Progress variant="ring" label="Uploading" value={0.4} />
   */
  readonly variant?: 'bar' | 'ring'
}

/**
 * Renders how far something is. It renders on the server and animates in
 * CSS. Use a Spinner for what is short or already named beside it, and
 * this for something long enough to measure.
 *
 * @param props - Native `span` attributes, the label and the value.
 *
 * @example
 * const view = <Progress label="Importing contacts" value={0.4} />
 *
 * @example
 * const view = <Progress label="Importing contacts" />
 */
export function Progress({
  label,
  value,
  variant = 'bar',
  size = 'medium',
  className,
  style,
  ...props
}: ProgressProps) {
  return (
    <span
      role="progressbar"
      data-size={size}
      aria-label={label}
      aria-valuenow={value === undefined ? undefined : Math.round(value * 100)}
      className={joinClassNames(styles[variant], className)}
      style={{ ...style, '--_value': value } as CSSProperties}
      {...props}>
      {variant === 'ring' && value === undefined && <Spinner />}
      {variant === 'ring' && value !== undefined && (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <circle className={styles.track} cx="9" cy="9" r="7" />
          <circle className={styles.arc} cx="9" cy="9" r="7" pathLength="1" />
        </svg>
      )}
    </span>
  )
}
