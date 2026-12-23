import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Button.module.css'

/**
 * Props for the Button component, extending the native button
 * attributes, including `ref`.
 *
 * @example
 * const props: ButtonProps = { variant: 'solid', children: 'Save' }
 * const view = <Button {...props} />
 */
export interface ButtonProps extends ComponentProps<'button'> {
  /**
   * Visual weight of the button. Use one `solid` button per view, and
   * `bare` for a quiet one with no fill until it is hovered. `danger`
   * is for what cannot be undone, such as deleting. Defaults to `soft`.
   *
   * @example
   * const view = <Button variant="solid">Save</Button>
   */
  readonly variant?: 'solid' | 'soft' | 'bare' | 'danger'

  /**
   * What to do to the element named by `commandFor`, with no
   * JavaScript. The native attribute, which React does not type yet.
   *
   * @example
   * const view = <Button command="show-modal" commandFor="details">Details</Button>
   */
  readonly command?: 'show-modal' | 'close' | 'request-close' | `--${string}`

  /**
   * The `id` of the element that `command` acts on.
   *
   * @example
   * const view = <Button command="close" commandFor="details">Close</Button>
   */
  readonly commandFor?: string
}

/**
 * Renders a native button. It has no state, so it renders on the
 * server and ships no JavaScript unless a client component uses it.
 * An icon goes in `children`, before or after the label. The `type` is
 * `button`, so pass `submit` for one that sends a form.
 *
 * `aria-disabled` looks the same as `disabled` and keeps focus, but the
 * caller has to ignore the press. With `aria-busy` as well, the button
 * looks at work and not unavailable.
 *
 * @param props - Native button attributes and the visual variant.
 *
 * @example
 * const view = <Button variant="solid">Save</Button>
 */
export function Button({
  variant = 'soft',
  className,
  type = 'button',
  commandFor,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={joinClassNames(styles.root, className)}
      data-variant={variant}
      {...{ commandfor: commandFor }}
      {...props}
    />
  )
}
