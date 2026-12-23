'use client'

import { useEffect, useState } from 'react'
import { Icon } from 'docs:components/Icon'
import styles from './CopyButton.module.css'

/**
 * Props for the CopyButton component.
 */
export interface CopyButtonProps {
  /**
   * What goes to the clipboard.
   */
  readonly text: string
}

/**
 * Renders a button that copies text, and confirms it for two seconds.
 * When the browser denies access to the clipboard, it says so.
 *
 * @param props - The text to copy.
 */
export function CopyButton({ text }: CopyButtonProps) {
  const [message, setMessage] = useState('')

  useEffect(
    function () {
      if (message === '') {
        return
      }

      const timeout = setTimeout(function () {
        setMessage('')
      }, 2000)

      return function () {
        clearTimeout(timeout)
      }
    },
    [message]
  )

  async function onClick() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied')
    } catch {
      setMessage('Select the code to copy it')
    }
  }

  return (
    <div className={styles.root}>
      <span className={styles.message} role="status">
        {message}
      </span>
      <button type="button" className={styles.button} aria-label="Copy code" onClick={onClick}>
        <Icon name={message === 'Copied' ? 'done' : 'copy'} />
      </button>
    </div>
  )
}
