'use client'

import { startTransition, use, useTransition, type MouseEvent } from 'react'
import { useFormStatus } from 'react-dom'
import { BusyLabel } from 'design:components/BusyLabel'
import { type ButtonBaseProps } from 'design:components/Button'
import { RetryContext } from 'design:components/RetryContext'
import { runCommand } from 'design:runCommand'

/**
 * Renders what a Button is when it has to wait for something: its action,
 * the form around it, or the content that an ErrorBoundary tries again.
 * It is internal, and apart from Button so that a plain one ships no
 * JavaScript. Button gives it its look.
 *
 * While busy it keeps its focus, size and accessible name, and a press
 * does nothing, including the Enter key in a text field of its form.
 *
 * @param props - Button props, with the classes and the icon resolved.
 */
export function BusyButton({
  action,
  command,
  commandFor,
  type,
  children,
  onClick,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonBaseProps) {
  const retry = use(RetryContext)
  const { pending: isSending } = useFormStatus()
  const [isRunning, startAction] = useTransition()
  const isBusy = isRunning || (type === 'submit' && isSending)
  const isRetry = command === '--retry' && commandFor === undefined

  if (isRetry && retry === null) {
    throw new Error(
      'Button command="--retry" requires the fallback of an <ErrorBoundary> around it'
    )
  }

  function onButtonClick(event: MouseEvent<HTMLButtonElement>) {
    if (isBusy || ariaDisabled === true || ariaDisabled === 'true') {
      // Unlike `disabled`, `aria-disabled` does not stop a form submission.
      event.preventDefault()

      return
    }

    onClick?.(event)

    if (event.defaultPrevented || (action === undefined && !isRetry)) {
      return
    }

    const button = event.currentTarget

    startAction(async function () {
      await action?.()

      if (isRetry && retry !== null) {
        // After an await, an update is no longer part of the transition.
        startTransition(retry)

        return
      }

      const target = commandFor === undefined ? null : document.getElementById(commandFor)

      if (command !== undefined && target !== null) {
        runCommand(target, command, button)
      }
    })
  }

  // The browser would run it with the press, and not once the action is done.
  const nativeCommand = action === undefined ? { command, commandfor: commandFor } : {}

  return (
    <button
      {...props}
      {...nativeCommand}
      type={type}
      aria-busy={isBusy}
      aria-disabled={isBusy || ariaDisabled}
      onClick={onButtonClick}>
      <BusyLabel isBusy={isBusy}>{children}</BusyLabel>
    </button>
  )
}
