'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { animate } from 'motion/react'
import { toTabsId } from 'design:components/useTabs'
import { glide } from 'design:springs'

/**
 * How far a panel moves as it comes and goes, in pixels.
 */
const distance = 24

/**
 * Moves the panels of a Tabs in the direction of the change. For a tab
 * further right, the old panel leaves to the left while the new one comes
 * in from the right, and the other way around. The height follows, so what
 * is below does not jump. With reduced motion they only fade.
 *
 * @param id - Identifies the set of tabs.
 * @param shownValue - Value of the panel to show.
 * @returns Value of the panel that is on its way out, if any. It has to
 * stay rendered until then.
 *
 * @example
 * const leavingValue = usePanelMotion(id, shownValue)
 */
export function usePanelMotion(id: string, shownValue: string) {
  const [currentValue, setCurrentValue] = useState(shownValue)
  const [leavingValue, setLeavingValue] = useState<string>()
  // The panel that was still on its way out when the next change came.
  const interruptedValue = useRef<string>(undefined)

  // During the render, so the old panel is never hidden in between.
  if (shownValue !== currentValue) {
    setCurrentValue(shownValue)
    setLeavingValue(currentValue)
  }

  useLayoutEffect(
    function () {
      if (leavingValue === undefined) {
        return undefined
      }

      const entering = document.getElementById(toTabsId(id, 'panel', shownValue))
      const leaving = document.getElementById(toTabsId(id, 'panel', leavingValue))

      if (leaving === null) {
        return undefined
      }

      // The old panel lies over the new one, wherever each is in the page.
      // A tab without a panel leaves nothing to measure but the old one.
      const { offsetTop, offsetLeft, offsetWidth } = entering ?? leaving

      leaving.style.setProperty('--_top', `${offsetTop}px`)
      leaving.style.setProperty('--_left', `${offsetLeft}px`)
      leaving.style.setProperty('--_width', `${offsetWidth}px`)

      const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const offset = isReduced ? 0 : distance * getDirection(id, leavingValue, shownValue)
      const animations = [
        animate(leaving, { opacity: 0, x: -offset }, { ...glide, opacity: { duration: 0.15 } }),
      ]

      if (entering !== null) {
        // Coming back before it was gone, it turns around from where it is.
        const isReturning = interruptedValue.current === shownValue

        if (!isReturning) {
          // Motion starts on the next frame, which would show the panel in place first.
          entering.style.opacity = '0'
        }

        animations.push(
          animate(
            entering,
            isReturning ? { opacity: 1, x: 0 } : { opacity: [0, 1], x: [offset, 0] },
            glide
          )
        )

        // A change that was interrupted leaves a height behind, so the old one is read first.
        const from = leaving.offsetHeight

        leaving.style.height = ''
        entering.style.height = ''

        const to = entering.offsetHeight

        if (!isReduced && from !== to) {
          entering.style.height = `${from}px`

          animations.push(
            animate(from, to, {
              ...glide,
              onUpdate: (height) => (entering.style.height = `${height}px`),
            })
          )
        }
      }

      interruptedValue.current = undefined

      let isStopped = false

      void Promise.all(animations).then(function () {
        if (isStopped) {
          return
        }

        // From here on the content sets the height again.
        entering?.style.removeProperty('height')
        isStopped = true
        setLeavingValue(undefined)
      })

      return function () {
        if (!isStopped) {
          interruptedValue.current = leavingValue
        }

        isStopped = true
        animations.forEach((animation) => animation.stop())
      }
    },
    [id, shownValue, leavingValue]
  )

  return leavingValue
}

/**
 * Tells which way a change goes: 1 to a tab further right, and -1 to one
 * further left. It is the place on screen and not the order in the page,
 * so it holds when the text runs from right to left.
 */
function getDirection(id: string, from: string, to: string) {
  const [fromLeft = 0, toLeft = 0] = [from, to].map(
    (value) => document.getElementById(toTabsId(id, 'tab', value))?.getBoundingClientRect().left
  )

  return toLeft > fromLeft ? 1 : -1
}
