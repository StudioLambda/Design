'use client'

import { startTransition, useEffect, useRef, useState } from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import styles from './CopyButton.module.css'

/**
 * Props for the CopyButton component.
 */
export interface CopyButtonProps {
  /**
   * Name of the button.
   */
  readonly label: string

  /**
   * What it says once the code is copied.
   */
  readonly copiedLabel: string

  /**
   * What it says when the browser does not allow it.
   */
  readonly failedLabel: string
}

/**
 * Renders the button that copies the code of the CodeBlock around it, and
 * says for two seconds how it went. It is internal, and apart from
 * CodeBlock so that the code stays on the server. It reads the text from
 * the page, so the code is not sent a second time.
 *
 * @param props - The name of the button and what it says.
 *
 * @example
 * const view = <CopyButton label="Copy" copiedLabel="Copied" failedLabel="Not copied" />
 */
export function CopyButton({ label, copiedLabel, failedLabel }: CopyButtonProps) {
  const root = useRef<HTMLSpanElement>(null)
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)

  useEffect(
    function () {
      if (result === null) {
        return
      }

      const timeout = setTimeout(() => setResult(null), 2000)

      return () => clearTimeout(timeout)
    },
    [result]
  )

  async function copy() {
    const code = root.current?.closest('figure')?.querySelector('pre')?.textContent ?? ''
    const next = await navigator.clipboard.writeText(code).then(
      () => 'copied' as const,
      () => 'failed' as const
    )

    // After an await, an update is no longer part of the transition.
    startTransition(() => setResult(next))
  }

  return (
    <span ref={root} className={styles.root}>
      <span role="status">
        {result === 'copied' && copiedLabel}
        {result === 'failed' && failedLabel}
      </span>
      <Button
        label={label}
        icon={
          <Icon
            path={
              result === 'copied'
                ? 'm4 9.5 3.5 3.5L14 5.5'
                : 'M6.5 6.5V4a1.5 1.5 0 0 1 1.5-1.5h6A1.5 1.5 0 0 1 15.5 4v6a1.5 1.5 0 0 1-1.5 1.5h-2.5M4 6.5h6A1.5 1.5 0 0 1 11.5 8v6a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V8A1.5 1.5 0 0 1 4 6.5Z'
            }
          />
        }
        action={copy}
      />
    </span>
  )
}
