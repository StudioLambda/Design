'use client'

import { useLayoutEffect, useRef, type RefObject } from 'react'
import { animate } from 'motion/react'
import { glide } from 'design:springs'

/**
 * How far the days move as a month comes in, in pixels.
 */
const distance = 12

/**
 * Brings in the days of each new month from the side it is on: a later
 * one from the end, and an earlier one from the start. The first month is
 * there already, so it does not move. With reduced motion they only fade.
 *
 * @param grid - The table with the days.
 * @param month - Month on screen, as `2026-12`.
 *
 * @example
 * useMonthMotion(gridReference, activeDate.slice(0, 7))
 */
export function useMonthMotion(grid: RefObject<HTMLTableElement | null>, month: string) {
  const previousMonth = useRef(month)

  useLayoutEffect(
    function () {
      const days = grid.current?.tBodies[0]
      const isLater = month > previousMonth.current

      if (days === undefined || month === previousMonth.current) {
        return undefined
      }

      previousMonth.current = month

      const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const isReversed = getComputedStyle(days).direction === 'rtl'
      const offset = isReduced ? 0 : isLater === isReversed ? -distance : distance

      // Motion starts on the next frame, which would show the days in place first.
      days.style.setProperty('opacity', '0')

      const animation = animate(days, { opacity: [0, 1], x: [offset, 0] }, glide)

      return () => animation.stop()
    },
    [grid, month]
  )
}
