import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Spinner.module.css'

/**
 * Props for the Spinner component, extending the native span
 * attributes, including `ref`. It draws its own content, so `children`
 * are not shown.
 *
 * @example
 * const props: SpinnerProps = { label: 'Saving' }
 * const view = <Spinner {...props} />
 */
export interface SpinnerProps extends ComponentProps<'span'> {
  /**
   * What is under way, for screen readers. It is not shown. Leave it out
   * when text beside the spinner already says it: the spinner is then
   * decorative, and hidden from screen readers.
   *
   * @example
   * const view = <Spinner label="Saving" />
   */
  readonly label?: string
}

/**
 * Renders a turning ring, as large as the text around it and in the same
 * color. It animates in CSS, so it needs no JavaScript. With reduced
 * motion it fades in place.
 *
 * A labelled spinner is a `status`, which screen readers announce when
 * it appears without moving focus. One that is there from the first
 * render can be read, but may not be announced.
 *
 * @param props - Native span attributes and the label.
 *
 * @example
 * const view = <Spinner label="Saving" />
 */
export function Spinner({ label, className, ...props }: SpinnerProps) {
  const isDecorative = label === undefined

  return (
    <span
      className={joinClassNames(styles.root, className)}
      role={isDecorative ? undefined : 'status'}
      aria-hidden={isDecorative ? true : undefined}
      {...props}>
      <svg className={styles.ring} viewBox="0 0 18 18" aria-hidden="true">
        <circle className={styles.track} cx="9" cy="9" r="7" />
        <circle className={styles.arc} cx="9" cy="9" r="7" pathLength="100" />
      </svg>
      {/* Text, because a live region announces its content and not its name. */}
      {!isDecorative && <span className={styles.label}>{label}</span>}
    </span>
  )
}
