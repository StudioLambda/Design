import { type ComponentProps } from 'react'
import { Icon } from 'design:components/Icon'
import { LoadingImage } from 'design:components/LoadingImage'
import { joinClassNames } from 'design:joinClassNames'
import { toInitials } from 'design:toInitials'
import styles from './Avatar.module.css'

/**
 * What each status says when the caller does not.
 */
const statusLabels = { online: 'Online', away: 'Away', offline: 'Offline' }

/**
 * Props for the Avatar component, extending the native span
 * attributes, including `ref`.
 *
 * @example
 * const props: AvatarProps = { name: 'Ana Puig', src: '/ana.jpg' }
 * const view = <Avatar {...props} />
 */
export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /**
   * Name of the person or the team. It gives the initials, and it is what
   * screen readers say. Defaults to none, which shows an icon and is
   * hidden from them unless there is a status.
   *
   * @example
   * const view = <Avatar name="Ana Puig" />
   */
  readonly name?: string

  /**
   * Address of the picture. The initials show while it loads, and stay if
   * it fails. Defaults to none.
   *
   * @example
   * const view = <Avatar name="Ana Puig" src="/ana.jpg" />
   */
  readonly src?: string

  /**
   * How large it is: 28px, 40px or 64px, which follow the font size of
   * the reader. Defaults to that of the AvatarGroup around it, or to
   * `medium`.
   *
   * @example
   * const view = <Avatar name="Ana Puig" size="large" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Whether the person is here. The dot is amber for `away` and rose for
   * `offline`, and screen readers get it in words. Defaults to none.
   *
   * @example
   * const view = <Avatar name="Ana Puig" status="online" />
   */
  readonly status?: 'online' | 'away' | 'offline'

  /**
   * The status in words. Defaults to `Online`, `Away` or `Offline`.
   *
   * @example
   * const view = <Avatar name="Ana Puig" status="online" statusLabel="En línia" />
   */
  readonly statusLabel?: string
}

/**
 * Renders the picture of a person or a team. The initials are behind it
 * from the start, so a slow or a broken picture leaves no hole.
 *
 * Where the name is written beside it, add `aria-hidden`, so that screen
 * readers do not say it twice.
 *
 * @param props - Native span attributes, the person and the size.
 *
 * @example
 * const view = <Avatar name="Ana Puig" src="/ana.jpg" status="online" />
 */
export function Avatar({
  name = '',
  src,
  size,
  status,
  statusLabel = status && statusLabels[status],
  className,
  ...props
}: AvatarProps) {
  const label = [name, statusLabel].filter(Boolean).join(', ')

  return (
    <span
      role="img"
      aria-label={label || undefined}
      aria-hidden={label === '' || undefined}
      className={joinClassNames(styles.root, className)}
      data-size={size}
      data-status={status}
      // Tells Indicator to follow a circle, and not the corner of a control.
      data-round
      {...props}>
      <span className={styles.face}>
        {toInitials(name) || (
          <Icon path="M9 8.75a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 15.25a5.5 5.5 0 0 1 11 0" />
        )}
        {src !== undefined && <LoadingImage className={styles.image} src={src} alt="" />}
      </span>
      {status !== undefined && <span className={styles.status} />}
    </span>
  )
}
