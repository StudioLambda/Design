'use client'

import { useEffect } from 'react'

/**
 * Props for the DialogFallback component.
 */
export interface DialogFallbackProps {
  /**
   * The `id` of the dialog.
   */
  readonly id: string
}

/**
 * Renders nothing, and gives a dialog what an older browser lacks: the
 * buttons with a `command`, and the press outside that closes it. Where
 * the browser has them it does nothing. It is apart from Dialog, so that
 * Dialog itself renders on the server.
 */
export function DialogFallback({ id }: DialogFallbackProps) {
  useEffect(
    function () {
      const element = document.getElementById(id)

      if (!(element instanceof HTMLDialogElement)) {
        return undefined
      }

      const dialog = element
      const listeners = new AbortController()
      const { signal } = listeners
      let isPressOutside = false

      function onCommand(event: MouseEvent) {
        const button =
          event.target instanceof Element
            ? event.target.closest(`button[commandfor="${CSS.escape(id)}"]`)
            : null

        if (button === null || event.defaultPrevented) {
          return
        }

        const command = button.getAttribute('command')

        if (command === 'show-modal' && !dialog.open) {
          dialog.showModal()
        } else if (command === 'close') {
          dialog.close()
        } else if (command === 'request-close') {
          requestClose(dialog)
        }
      }

      function onPointerDown(event: PointerEvent) {
        isPressOutside = isOutside(dialog, event)
      }

      function onClick(event: MouseEvent) {
        // Both ends count, so selecting text past the edge keeps it open.
        if (
          dialog.getAttribute('closedby') === 'any' &&
          isPressOutside &&
          isOutside(dialog, event)
        ) {
          requestClose(dialog)
        }
      }

      if (!('commandForElement' in HTMLButtonElement.prototype)) {
        document.addEventListener('click', onCommand, { signal })
      }

      if (!('closedBy' in HTMLDialogElement.prototype)) {
        dialog.addEventListener('pointerdown', onPointerDown, { signal })
        dialog.addEventListener('click', onClick, { signal })
      }

      return function () {
        listeners.abort()
      }
    },
    [id]
  )

  return null
}

/**
 * Closes a dialog unless a `cancel` handler prevents it, as Escape does.
 */
function requestClose(dialog: HTMLDialogElement) {
  if (!dialog.open) {
    return
  }

  if (typeof dialog.requestClose === 'function') {
    dialog.requestClose()
  } else if (dialog.dispatchEvent(new Event('cancel', { cancelable: true }))) {
    dialog.close()
  }
}

/**
 * Tells whether a press was on the backdrop, which reports the dialog
 * itself as its target.
 */
function isOutside(dialog: HTMLDialogElement, { target, clientX, clientY }: MouseEvent) {
  const { left, right, top, bottom } = dialog.getBoundingClientRect()

  return (
    target === dialog && (clientX < left || clientX > right || clientY < top || clientY > bottom)
  )
}
