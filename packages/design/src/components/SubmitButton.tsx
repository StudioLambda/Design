'use client'

import { useFormStatus } from 'react-dom'
import { BusyButton } from 'design:components/BusyButton'
import { type ButtonProps } from 'design:components/Button'

/**
 * Props for the SubmitButton component, which are those of Button. The
 * `type` is always `submit`.
 *
 * @example
 * const props: SubmitButtonProps = { variant: 'solid', children: 'Sign up' }
 * const view = <SubmitButton {...props} />
 */
export interface SubmitButtonProps extends Omit<ButtonProps, 'type'> {}

/**
 * Renders the button that sends the form around it, and stays busy while
 * the action of that form runs. Like ActionButton, it keeps its focus,
 * size and accessible name, and ignores further presses, including the
 * Enter key in a text field.
 *
 * It works in a Form and in a plain `<form>` with an `action` function.
 *
 * @param props - Button props.
 *
 * @example
 * const view = (
 *   <Form action={signUp}>
 *     <SubmitButton variant="solid">Sign up</SubmitButton>
 *   </Form>
 * )
 */
export function SubmitButton(props: SubmitButtonProps) {
  const { pending } = useFormStatus()

  return <BusyButton {...props} type="submit" isBusy={pending} />
}
