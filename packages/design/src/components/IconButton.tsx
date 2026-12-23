import { type ReactNode } from 'react'
import { Button, type ButtonProps } from 'design:components/Button'
import { joinClassNames } from 'design:joinClassNames'
import styles from './IconButton.module.css'

/**
 * Props for the IconButton component, extending those of Button,
 * including `ref`. The icon takes the place of `children`, and `label`
 * that of `aria-label`.
 *
 * @example
 * const props: IconButtonProps = { label: 'Close', icon: <CloseIcon /> }
 * const view = <IconButton {...props} />
 */
export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'aria-label'> {
  /**
   * Accessible name of the button, which is not shown. Name the action
   * and not the icon: `Close`, never `Cross`.
   *
   * @example
   * const view = <IconButton label="Close" icon={<CloseIcon />} />
   */
  readonly label: string

  /**
   * The icon to show, centred at its own size. Draw it in
   * `currentColor` so that it follows the variant and the disabled
   * state. Screen readers read `label` in its place.
   *
   * @example
   * const view = <IconButton label="Close" icon={<CloseIcon />} />
   */
  readonly icon: ReactNode

  /**
   * Visual weight, as in Button. Defaults to `bare`, where Button
   * defaults to `soft`.
   *
   * @example
   * const view = <IconButton variant="soft" label="Close" icon={<CloseIcon />} />
   */
  readonly variant?: ButtonProps['variant']
}

/**
 * Renders a square Button that shows only an icon. It has no state, so
 * it renders on the server and ships no JavaScript unless a client
 * component uses it.
 *
 * @param props - Button props, the icon and the name of the action.
 *
 * @example
 * const view = <IconButton label="Close" icon={<CloseIcon />} />
 */
export function IconButton({
  label,
  icon,
  variant = 'bare',
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      className={joinClassNames(styles.root, className)}
      aria-label={label}>
      {icon}
    </Button>
  )
}
