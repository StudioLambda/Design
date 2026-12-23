'use client'

import { useEffect } from 'react'
import { followAnchor } from 'design:followAnchor'
import { growFromAnchor } from 'design:growFromAnchor'
import { showOnInterest, type InterestGroup } from 'design:showOnInterest'

/**
 * All popovers that a link shows, since only one of them does at a time.
 * They are apart from the tooltips, which can be on something inside one.
 */
const previews: InterestGroup = { closedAt: -Infinity }

/**
 * Props for the PopoverAnchor component.
 */
export interface PopoverAnchorProps {
  /**
   * The `id` of the popover.
   */
  readonly id: string
}

/**
 * Renders nothing, and ties a popover to its opener: the panel grows out
 * of it, closes when a link inside is followed, and stays beside it in a browser without anchor positioning. It
 * also shows it for a Link with `interestFor` where the browser does
 * not. It is apart from Popover, so that Popover itself renders on the server.
 */
export function PopoverAnchor({ id }: PopoverAnchorProps) {
  useEffect(
    function () {
      const popover = document.getElementById(id)

      function onToggle(event: ToggleEvent) {
        const opener = event.newState === 'open' ? findOpener(event, id) : null

        if (popover !== null && opener !== null) {
          followAnchor(popover, opener, 'below')
          growFromAnchor(popover, opener)
        }
      }

      // A link to the same page would leave it open over what it goes to.
      function onClick(event: MouseEvent) {
        if (event.target instanceof Element && event.target.closest('a[href]') !== null) {
          popover?.hidePopover()
        }
      }

      popover?.addEventListener('toggle', onToggle)
      popover?.addEventListener('click', onClick)

      const stop =
        popover === null || 'interestForElement' in HTMLAnchorElement.prototype
          ? undefined
          : showOnInterest(popover, `[interestfor="${CSS.escape(id)}"]`, previews)

      return function () {
        popover?.removeEventListener('toggle', onToggle)
        popover?.removeEventListener('click', onClick)
        stop?.()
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
  const name = CSS.escape(id)
  const selector = `[popovertarget="${name}"], [interestfor="${name}"]`
  const buttons = [...document.querySelectorAll(selector)]

  return (
    event.source ??
    buttons.find((button) => button === document.activeElement) ??
    buttons[0] ??
    document.activeElement
  )
}
