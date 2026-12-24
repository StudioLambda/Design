import { type ComponentProps, type ReactNode } from 'react'
import { BusyButton } from 'design:components/BusyButton'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Button.module.css'

/**
 * Props that every Button takes, extending the native button attributes,
 * including `ref`.
 */
export interface ButtonBaseProps extends ComponentProps<'button'> {
  /**
   * Visual weight of the button. Use one `solid` button per view, and
   * `bare` for a quiet one with no fill until it is hovered. `danger`
   * is for what cannot be undone, such as deleting. Defaults to `soft`,
   * and to `bare` with an `icon`.
   *
   * @example
   * const view = <Button variant="solid">Save</Button>
   */
  readonly variant?: 'solid' | 'soft' | 'bare' | 'danger'

  /**
   * How large it looks: 32px high for `small`, 44px for `medium` and 52px
   * for `large`. Use `small` beside the title of a card or in a row of a
   * list, where it can still be pressed over 44px, so leave 12px above and
   * below it. Use `large` for the main step of a landing page. Defaults to
   * `medium`.
   *
   * @example
   * const view = <Button size="small" href="/huts/">See the huts</Button>
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Where it goes. It is then a native link that looks like a button, for
   * the main step of a page. Only for going somewhere, so `disabled` and
   * the props below do nothing with it. Defaults to no link.
   *
   * @example
   * const view = <Button variant="solid" href="/sign-up/">Start free</Button>
   */
  readonly href?: string

  /**
   * Runs inside a transition when the button is pressed. The button shows
   * a spinner and ignores presses until the promise settles. Accepts a
   * Server Function. A rejection reaches the nearest error boundary. An
   * `onClick` runs before it, and stops it with `preventDefault()`.
   *
   * @example
   * const view = <Button action={save}>Save</Button>
   */
  readonly action?: () => Promise<void>

  /**
   * What to do to the dialog named by `commandFor`, with no
   * JavaScript. The native attribute, which React does not type yet.
   * With an `action` it waits until that is done, and does not happen
   * when it fails.
   *
   * @example
   * const view = <Button command="show-modal" commandFor="details">Details</Button>
   *
   * @example
   * const view = <Button action={remove} command="close" commandFor="confirm">Delete</Button>
   */
  readonly command?: 'show-modal' | 'close' | 'request-close'

  /**
   * The `id` of the dialog that `command` acts on.
   *
   * @example
   * const view = <Button command="close" commandFor="details">Close</Button>
   */
  readonly commandFor?: string

  /**
   * Makes the ErrorBoundary around the button render its content again.
   * Only for a button in its `fallback`. With an `action` it waits until
   * that is done.
   *
   * @example
   * const fallback = <Button retry>Try again</Button>
   */
  readonly retry?: boolean
}

/**
 * Props of a Button with a text.
 */
interface ButtonTextProps {
  readonly icon?: undefined
  readonly label?: undefined
}

/**
 * Props of a Button that shows only an icon.
 */
interface ButtonIconProps {
  /**
   * The icon to show in place of `children`, in a square button. Draw it
   * in `currentColor` so that it follows the variant and the disabled
   * state. An icon beside a text goes in `children` with it.
   *
   * @example
   * const view = <Button label="Close" icon={<CloseIcon />} />
   */
  readonly icon: ReactNode

  /**
   * Accessible name of a button with an `icon`, which is not shown. Name
   * the action and not the icon: `Close`, never `Cross`.
   *
   * @example
   * const view = <Button label="Close" icon={<CloseIcon />} />
   */
  readonly label: string

  readonly children?: undefined
}

/**
 * Props for the Button component, extending the native button
 * attributes, including `ref`. It has either `children`, or an `icon`
 * with a `label`.
 *
 * @example
 * const props: ButtonProps = { variant: 'solid', children: 'Save' }
 * const view = <Button {...props} />
 */
export type ButtonProps = ButtonBaseProps & (ButtonTextProps | ButtonIconProps)

/**
 * Renders a native button, or a native link with an `href`. It renders on
 * the server, and ships JavaScript only when it has something to wait for:
 *
 * - With an `action`, until the promise settles.
 * - With `type="submit"`, while the action of the form around it runs.
 *   That is a Form, or a plain `<form>` with an `action` function.
 * - With `retry`, until the content is ready or fails again.
 *
 * It then keeps its focus, size and accessible name under a spinner, and
 * ignores presses. The `type` is `button`, so pass `submit` for one that
 * sends a form.
 *
 * `aria-disabled` looks the same as `disabled` and keeps focus. In a
 * button without any of the above, the caller has to ignore the press.
 *
 * @param props - Native button attributes, the variant and the action.
 *
 * @example
 * const view = <Button variant="solid">Save</Button>
 *
 * @example
 * const view = <Button label="Close" icon={<CloseIcon />} />
 *
 * @example
 * const view = (
 *   <Form action={signUp}>
 *     <Button type="submit" variant="solid">Sign up</Button>
 *   </Form>
 * )
 */
export function Button({
  icon,
  label,
  variant = icon === undefined ? 'soft' : 'bare',
  size = 'medium',
  href,
  action,
  command,
  commandFor,
  retry = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const attributes = {
    ...props,
    type,
    'className': joinClassNames(styles.root, className),
    'aria-label': label ?? props['aria-label'],
    'data-variant': variant,
    'data-size': size,
    'data-icon': icon === undefined ? undefined : true,
  }

  if (href !== undefined) {
    return (
      <a {...(attributes as ComponentProps<'a'>)} href={href} type={undefined}>
        {icon ?? children}
      </a>
    )
  }

  if (action !== undefined || type === 'submit' || retry) {
    return (
      <BusyButton
        {...attributes}
        action={action}
        command={command}
        commandFor={commandFor}
        retry={retry}>
        {icon ?? children}
      </BusyButton>
    )
  }

  return (
    <button {...attributes} {...{ command, commandfor: commandFor }}>
      {icon ?? children}
    </button>
  )
}
