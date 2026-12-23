import { Children, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import avatarStyles from './Avatar.module.css'
import styles from './AvatarGroup.module.css'

/**
 * Props for the AvatarGroup component, extending the native span
 * attributes, including `ref`. Name the group with `aria-label`.
 *
 * @example
 * const props: AvatarGroupProps = { max: 3, children: <Avatar name="Ana Puig" /> }
 * const view = <AvatarGroup {...props} />
 */
export interface AvatarGroupProps extends ComponentProps<'span'> {
  /**
   * The avatars, or what holds one each, such as a link. Give them
   * directly and not in a fragment, because each child counts as one.
   *
   * @example
   * const view = <AvatarGroup><Avatar name="Ana Puig" /></AvatarGroup>
   */
  readonly children: ReactNode

  /**
   * How many avatars to show. A number takes the place of the rest.
   * Defaults to all of them.
   *
   * @example
   * const view = <AvatarGroup max={3}>{avatars}</AvatarGroup>
   */
  readonly max?: number

  /**
   * Size of all the avatars, which have none of their own here. Defaults
   * to `medium`.
   *
   * @example
   * const view = <AvatarGroup size="small">{avatars}</AvatarGroup>
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Goes after the number of avatars that are not shown, for screen
   * readers, as in `3 more`. Defaults to `more`.
   *
   * @example
   * const view = <AvatarGroup max={3} moreLabel="més">{avatars}</AvatarGroup>
   */
  readonly moreLabel?: string
}

/**
 * Renders avatars that overlap, each cut out around the one before it.
 * They spread apart a little under the pointer, and when the focus is on
 * one of them or on the button around them. The room they take stays the
 * same.
 *
 * It is a list of inline elements, so it can go inside a button that shows
 * everyone.
 *
 * @param props - Native span attributes, the avatars and how many to show.
 *
 * @example
 * const view = (
 *   <AvatarGroup max={2} aria-label="Reviewers">
 *     <Avatar name="Ana Puig" />
 *     <Avatar name="Marc Vila" />
 *     <Avatar name="Noor Haddad" />
 *   </AvatarGroup>
 * )
 */
export function AvatarGroup({
  children,
  max = Infinity,
  size = 'medium',
  moreLabel = 'more',
  className,
  style,
  ...props
}: AvatarGroupProps) {
  const avatars = Children.toArray(children)
  const shown: ReactNode[] = avatars.slice(0, max)
  const hiddenCount = avatars.length - shown.length

  if (hiddenCount > 0) {
    shown.push(
      <span
        key="more"
        role="img"
        aria-label={`${hiddenCount} ${moreLabel}`}
        className={avatarStyles.root}>
        <span className={joinClassNames(avatarStyles.face, styles.more)}>
          <span dir="ltr">+{hiddenCount}</span>
        </span>
      </span>
    )
  }

  return (
    <span
      role="list"
      className={joinClassNames(styles.root, className)}
      data-size={size}
      style={{ '--_count': shown.length, ...style } as CSSProperties}
      {...props}>
      {shown.map((avatar, index) => (
        <span
          key={index}
          role="listitem"
          className={styles.item}
          style={{ '--_index': index } as CSSProperties}>
          {avatar}
        </span>
      ))}
    </span>
  )
}
