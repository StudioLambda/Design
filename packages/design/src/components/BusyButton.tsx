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
  retry,
  type,
  children,
  onClick,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonBaseProps) {
  const retryContent = use(RetryContext)
  const { pending: isSending } = useFormStatus()
  const [isRunning, startAction] = useTransition()
  const isBusy = isRunning || (type === 'submit' && isSending)

  if (retry && retryContent === null) {
    throw new Error('Button retry requires the fallback of an <ErrorBoundary> around it')
  }

  function onButtonClick(event: MouseEvent<HTMLButtonElement>) {
    if (isBusy || ariaDisabled === true || ariaDisabled === 'true') {
      // Unlike `disabled`, `aria-disabled` does not stop a form submission.
      event.preventDefault()

      return
    }

    onClick?.(event)

    if (event.defaultPrevented || (action === undefined && !retry)) {
      return
    }

    startAction(async function () {
      await action?.()

      if (retry && retryContent !== null) {
        // After an await, an update is no longer part of the transition.
        startTransition(retryContent)
      }

      const dialog = commandFor === undefined ? null : document.getElementById(commandFor)

      if (dialog instanceof HTMLDialogElement) {
        runCommand(dialog, command)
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
