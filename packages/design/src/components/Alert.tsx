import { type ComponentProps, type ReactNode } from 'react'
import { StatusIcon, type Status } from 'design:components/StatusIcon'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Alert.module.css'

/**
 * Props for the Alert component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: AlertProps = { status: 'warning', children: 'Your trial ends tomorrow' }
 * const view = <Alert {...props} />
 */
export interface AlertProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * What it is about, which sets the icon and the color. The names are
   * those of the toasts. Use `warning` for what can still be avoided and
   * `error` for what went wrong. Screen readers do not get it, so the
   * words have to say it too. Defaults to `info`.
   *
   * @example
   * const view = <Alert status="error">The payment did not go through</Alert>
   */
  readonly status?: Status

  /**
   * Says it in a few words, above the rest. Leave it out for a message of
   * one line. Defaults to nothing.
   *
   * @example
   * const view = <Alert title="Payment failed">Your card has expired.</Alert>
   */
  readonly title?: ReactNode

  /**
   * What can be done about it, beside the words, or below them when there
   * is no room. Defaults to nothing.
   *
   * @example
   * const view = <Alert actions={<Button>Update the card</Button>}>Your card has expired.</Alert>
   */
  readonly actions?: ReactNode
}

/**
 * Renders a message that stays on the page, beside what it is about. For
 * something that just happened and can go away use a toast, and for one
 * control the `error` of its Field.
 *
 * It is a `note`, which screen readers find where it is and do not
 * announce, because it is part of the page. Give one that appears later a
 * `role`, so that it is: `alert` for a problem, which interrupts, and
 * `status` for the rest. An ErrorBoundary already announces its fallback,
 * so an Alert in there needs none.
 *
 * @param props - Native `div` attributes, the status and the words.
 *
 * @example
 * const view = (
 *   <Alert status="warning" title="Your trial ends tomorrow" actions={<Button>Upgrade</Button>}>
 *     Your projects stay, but nobody can edit them.
 *   </Alert>
 * )
 *
 * @example
 * const view = hasFailed && <Alert status="error" role="alert">The file was not saved</Alert>
 */
export function Alert({
  status = 'info',
  title,
  actions,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role="note"
      className={joinClassNames(styles.root, className)}
      data-status={status}
      {...props}>
      <div className={styles.icon}>
        <StatusIcon status={status} />
      </div>
      <div className={styles.content}>
        <div className={styles.words}>
          {title !== undefined && <div className={styles.title}>{title}</div>}
          {children}
        </div>
        {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      </div>
    </div>
  )
}
