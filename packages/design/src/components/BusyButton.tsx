'use client'

import { type MouseEvent } from 'react'
import { Button, type ButtonProps } from 'design:components/Button'
import { Spinner } from 'design:components/Spinner'
import { joinClassNames } from 'design:joinClassNames'
import styles from './BusyButton.module.css'

/**
 * Props for the BusyButton component, extending those of Button.
 */
export interface BusyButtonProps extends ButtonProps {
  /**
   * Whether the work that the button started is still under way.
   */
  readonly isBusy: boolean
}

/**
 * Renders a button that keeps its focus, size and accessible name while
 * busy, and ignores presses then. A spinner covers the label when the
 * work is not immediate. Internal: ActionButton and SubmitButton share it.
 *
 * @param props - Button props and whether it is busy.
 */
export function BusyButton({
  isBusy,
  className,
  children,
  'onClick': onButtonClick,
  'aria-disabled': ariaDisabled,
  ...props
}: BusyButtonProps) {
  function onClick(event: MouseEvent<HTMLButtonElement>) {
    if (isBusy || ariaDisabled === true || ariaDisabled === 'true') {
      // Unlike `disabled`, `aria-disabled` does not stop a form submission.
      event.preventDefault()

      return
    }

    onButtonClick?.(event)
  }

  return (
    <Button
      {...props}
      className={joinClassNames(styles.root, className)}
      aria-busy={isBusy}
      aria-disabled={isBusy || ariaDisabled}
      onClick={onClick}>
      <span className={styles.label}>{children}</span>
      {/* A wrapper, because Spinner sets its own position and size. */}
      {isBusy && (
        <span className={styles.spinner}>
          <Spinner />
        </span>
      )}
    </Button>
  )
}
