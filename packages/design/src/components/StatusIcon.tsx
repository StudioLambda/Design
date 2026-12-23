import { Icon } from 'design:components/Icon'
import styles from './StatusIcon.module.css'

/**
 * What a message is about. Everything that has a status uses these names:
 * Alert, the toasts and the error of a Field.
 */
export type Status = 'info' | 'success' | 'warning' | 'error'

/**
 * What is around the mark of a status. A warning has its own shape, so
 * that it does not depend on its color.
 */
const circle = 'M9 2a7 7 0 1 1 0 14a7 7 0 1 1 0-14Z'
const triangle =
  'M7.7 3.2 2.2 12.7a1.5 1.5 0 0 0 1.3 2.3h11a1.5 1.5 0 0 0 1.3-2.3L10.3 3.2a1.5 1.5 0 0 0-2.6 0Z'

/**
 * The mark of each status.
 */
const marks = {
  info: 'M9 8.5v4M9 5.5v.01',
  success: 'M6 9.25l2.1 2.1L12 7',
  warning: 'M9 7v3M9 12.4v.01',
  error: 'M9 5.25v4.25M9 12.5v.01',
}

/**
 * Props for the StatusIcon component.
 */
export interface StatusIconProps {
  /**
   * What the message is about.
   */
  readonly status: Status
}

/**
 * Renders the icon of a status, amber for a warning and rose for an
 * error. It is internal, and hidden from screen readers, so the words
 * beside it have to say the same.
 *
 * @param props - The status.
 *
 * @example
 * const view = <StatusIcon status="warning" />
 */
export function StatusIcon({ status }: StatusIconProps) {
  return (
    <span className={styles.root} data-status={status}>
      <Icon path={`${status === 'warning' ? triangle : circle}${marks[status]}`} />
    </span>
  )
}
