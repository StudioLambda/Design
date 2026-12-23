'use client'

import { startTransition, use } from 'react'
import { ActionButton, type ActionButtonProps } from 'design:components/ActionButton'
import { RetryContext } from 'design:components/ErrorBoundary'

/**
 * Props for the RetryButton component, extending those of ActionButton.
 *
 * @example
 * const props: RetryButtonProps = { children: 'Try again' }
 * const view = <RetryButton {...props} />
 */
export interface RetryButtonProps extends Omit<ActionButtonProps, 'action'> {
  /**
   * Runs before the content renders again, in the same transition. Use
   * it to replace what failed, such as a rejected promise, which would
   * only fail again. If it rejects, the boundary stays failed. Left out,
   * the same content renders again.
   *
   * @example
   * const view = <RetryButton action={refresh}>Try again</RetryButton>
   */
  readonly action?: () => void | Promise<void>
}

/**
 * Renders a button that makes the ErrorBoundary around it try its
 * content again. It belongs in the `fallback`, and throws anywhere else.
 * It stays busy until the content is ready or has failed again.
 *
 * @param props - ActionButton props, with an optional action.
 *
 * @example
 * const fallback = <RetryButton>Try again</RetryButton>
 * const view = <ErrorBoundary fallback={fallback}><Article /></ErrorBoundary>
 */
export function RetryButton({ action, ...props }: RetryButtonProps) {
  const retry = use(RetryContext)

  if (retry === null) {
    throw new Error('RetryButton requires the fallback of an <ErrorBoundary> around it')
  }

  return (
    <ActionButton
      {...props}
      action={async function () {
        await action?.()

        // After an await, an update is no longer part of the transition.
        startTransition(retry)
      }}
    />
  )
}
