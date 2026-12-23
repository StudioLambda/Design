'use client'

import { useEffect } from 'react'
import { followAnchor } from 'design:followAnchor'

/**
 * Props for the PopoverFallback component.
 */
export interface PopoverFallbackProps {
  /**
   * The `id` of the popover.
   */
  readonly id: string
}

/**
 * Renders nothing, and places a popover beside its opener in a browser
 * without anchor positioning. It is apart from Popover, so that Popover
 * itself renders on the server.
 */
export function PopoverFallback({ id }: PopoverFallbackProps) {
  useEffect(
    function () {
      const popover = document.getElementById(id)

      function onToggle(event: ToggleEvent) {
        const opener = event.newState === 'open' ? findOpener(event, id) : null

        if (popover !== null && opener !== null) {
          followAnchor(popover, opener, 'below')
        }
      }

      popover?.addEventListener('toggle', onToggle)

      return function () {
        popover?.removeEventListener('toggle', onToggle)
      }
    },
    [id]
  )

  return null
}

/**
 * Finds what opened a popover. The event knows it only in newer
 * browsers. Otherwise it is the button for it, and with several of them
 * the one that has the focus.
 */
function findOpener(event: ToggleEvent, id: string) {
  const buttons = [...document.querySelectorAll(`[popovertarget="${CSS.escape(id)}"]`)]

  return (
    event.source ??
    buttons.find((button) => button === document.activeElement) ??
    buttons[0] ??
    document.activeElement
  )
}
