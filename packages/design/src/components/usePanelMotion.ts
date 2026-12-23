'use client'

import { useLayoutEffect, useRef } from 'react'
import { animate } from 'motion/react'
import { toTabsId } from 'design:components/useTabs'
import { glide } from 'design:springs'

/**
 * How far a panel moves as it comes in, in pixels.
 */
const distance = 12

/**
 * Brings in each new panel of a Tabs with a short slide and a fade, from
 * the side that its tab is on. The first panel is there already, so it
 * does not move. With reduced motion a panel only fades.
 *
 * @param id - Identifies the set of tabs.
 * @param shownValue - Value of the panel on screen.
 *
 * @example
 * usePanelMotion(id, shownValue)
 */
export function usePanelMotion(id: string, shownValue: string) {
  const previousValue = useRef(shownValue)

  useLayoutEffect(
    function () {
      const previousTab = document.getElementById(toTabsId(id, 'tab', previousValue.current))
      const tab = document.getElementById(toTabsId(id, 'tab', shownValue))
      const panel = document.getElementById(toTabsId(id, 'panel', shownValue))

      previousValue.current = shownValue

      if (panel === null || tab === null || previousTab === null || tab === previousTab) {
        return undefined
      }

      const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      // The place on screen and not in the page, so it holds from right to left.
      const isAfter = tab.getBoundingClientRect().left > previousTab.getBoundingClientRect().left
      const from = isReduced ? 0 : isAfter ? distance : -distance
      const animation = animate(panel, { opacity: [0, 1], x: [from, 0] }, glide)

      return () => animation.stop()
    },
    [id, shownValue]
  )
}
