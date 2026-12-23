import { type ComponentProps, type ReactNode } from 'react'
import { IndicatorMark } from 'design:components/IndicatorMark'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Indicator.module.css'

/**
 * Props for the Indicator component, extending the native span
 * attributes, including `ref`. The element to mark goes in `children`.
 *
 * @example
 * const props: IndicatorProps = { count: 3, label: '3 unread messages' }
 * const view = (
 *   <Indicator {...props}>
 *     <Button>Inbox</Button>
 *   </Indicator>
 * )
 */
export interface IndicatorProps extends ComponentProps<'span'> {
  /**
   * What the mark means, for screen readers, which read it right after
   * the element. It is not shown. Write the whole meaning with the exact
   * number, since the mark itself is hidden from them. It is left out
   * while there is no mark.
   *
   * @example
   * const view = <Indicator count={3} label="3 unread messages"><Button>Inbox</Button></Indicator>
   */
  readonly label: string

  /**
   * What the mark shows. A number goes inside it, and shows as `+99`
   * above 99. `true` is a plain dot. With `false`, zero or less there is
   * no mark, so the number of something can be passed as it is. Defaults
   * to `true`.
   *
   * @example
   * const view = <Indicator count={hasUpdate} label="Update available"><Button>Settings</Button></Indicator>
   */
  readonly count?: number | boolean

  /**
   * Icon to show in place of the number, in a neutral circle that grows
   * with the element. Draw it in `currentColor`. `count` still shows and
   * hides it. Defaults to none.
   *
   * @example
   * const view = <Indicator icon={<LockIcon />} label="Private"><Avatar name="Ana Puig" /></Indicator>
   */
  readonly icon?: ReactNode

  /**
   * Corner that the mark is on. The sides follow the direction of the
   * text. Defaults to `top-end`.
   *
   * @example
   * const view = <Indicator placement="bottom-end" label="Online"><Button>Erik</Button></Indicator>
   */
  readonly placement?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
}

/**
 * Attaches a mark to a corner of an element, such as a button or an
 * Avatar: a dot, a number or an icon. The element keeps its size, its place and its
 * presses, and stays rendered on the server: only the mark sends
 * JavaScript, to animate. Around plain text, such as the label of a tab,
 * the mark sits after the last letter and not over it.
 *
 * A change is not announced, because it would interrupt. Use `toast` for
 * news that cannot wait. For a word or a number that takes its own place
 * in a line, use Badge.
 *
 * It is as large as its element would be on its own. Where a column
 * stretches an element of a fixed width, set `align` on that Stack, or
 * the mark goes to the edge of the column.
 *
 * @param props - Native span attributes, the label, the corner and what the mark shows.
 *
 * @example
 * const view = (
 *   <Indicator count={3} label="3 unread messages">
 *     <Button label="Inbox" icon={<InboxIcon />} />
 *   </Indicator>
 * )
 *
 * @example
 * const view = (
 *   <Indicator icon={<LockIcon />} label="Private">
 *     <Avatar name="Ana Puig" />
 *   </Indicator>
 * )
 */
export function Indicator({
  label,
  count = true,
  icon,
  placement = 'top-end',
  className,
  children,
  ...props
}: IndicatorProps) {
  const isShown = Number(count) > 0

  return (
    <span className={joinClassNames(styles.root, className)} {...props}>
      {children}
      <span className={styles.frame} data-placement={placement} aria-hidden="true">
        <span className={styles.corner}>
          <IndicatorMark isShown={isShown} count={count} icon={icon} />
        </span>
      </span>
      {isShown && <span className={styles.label}>{label}</span>}
    </span>
  )
}
