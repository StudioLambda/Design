'use client'

import { useEffect } from 'react'
import { type DialogProps } from 'design:components/Dialog'
import { requestClose } from 'design:requestClose'

/**
 * How far the pointer moves before it is a drag, in pixels.
 */
const threshold = 8

/**
 * Letting go closes the drawer past this part of its size, or faster
 * than this speed, in pixels per millisecond.
 */
const closingPart = 0.35
const closingSpeed = 0.5

/**
 * Props for the DialogDrag component.
 */
export interface DialogDragProps {
  /**
   * The `id` of the drawer.
   */
  readonly id: string

  /**
   * The edge it goes back to.
   */
  readonly side: NonNullable<DialogProps['side']>
}

/**
 * Renders nothing, and lets a drawer follow the pointer to its edge. It
 * is internal, and apart from Dialog so that Dialog renders on the server
 * and one in the centre does not load it.
 */
export function DialogDrag({ id, side }: DialogDragProps) {
  useEffect(
    function () {
      const element = document.getElementById(id)

      if (!(element instanceof HTMLDialogElement)) {
        return undefined
      }

      const drawer = element
      const listeners = new AbortController()
      const { signal } = listeners
      let origin: { x: number; y: number } | undefined
      let isDragging = false
      let offset = 0
      let speed = 0
      let lastTime = 0

      /**
       * How far a pointer went towards the edge.
       */
      function getDistance({ x, y }: { x: number; y: number }) {
        if (side === 'bottom') {
          return y
        }

        const isReversed = getComputedStyle(drawer).direction === 'rtl'

        return (side === 'end') === isReversed ? -x : x
      }

      function onPointerDown(event: PointerEvent) {
        const target = event.target instanceof Element ? event.target : null
        const isHeader = drawer.firstElementChild?.contains(target)
        const isSwipe = event.pointerType === 'touch' && side !== 'bottom'
        const isControl = target?.closest('input, select, textarea, [role="slider"]')

        if (event.isPrimary && event.button === 0 && !isControl && (isHeader || isSwipe)) {
          origin = { x: event.clientX, y: event.clientY }
          isDragging = false
          offset = 0
          speed = 0
          lastTime = event.timeStamp
        }
      }

      function onPointerMove(event: PointerEvent) {
        if (origin === undefined) {
          return
        }

        const move = { x: event.clientX - origin.x, y: event.clientY - origin.y }
        const distance = getDistance(move)

        if (!isDragging) {
          const across = Math.abs(side === 'bottom' ? move.x : move.y)

          if (across > threshold && across > Math.abs(distance)) {
            origin = undefined
          }

          if (distance < threshold || across > distance) {
            return
          }

          isDragging = true
          drawer.setPointerCapture(event.pointerId)
          drawer.style.transition = 'none'
          drawer.style.userSelect = 'none'
        }

        const next = Math.max(0, distance - threshold)

        speed = (next - offset) / Math.max(event.timeStamp - lastTime, 1)
        lastTime = event.timeStamp
        offset = next

        // The way back from the distance to the axis of the screen.
        const sign = getDistance({ x: 1, y: 1 })

        drawer.style.translate = side === 'bottom' ? `0 ${offset}px` : `${offset * sign}px 0`
      }

      function onPointerEnd(event: PointerEvent) {
        const size = side === 'bottom' ? drawer.offsetHeight : drawer.offsetWidth
        const isClosing =
          event.type === 'pointerup' && (offset > size * closingPart || speed > closingSpeed)

        origin = undefined

        if (!isDragging) {
          return
        }

        isDragging = false

        // From where it is, the stylesheet takes it to either end.
        drawer.style.transition = ''
        drawer.style.translate = ''
        drawer.style.userSelect = ''

        if (isClosing) {
          requestClose(drawer)
        }
      }

      drawer.addEventListener('pointerdown', onPointerDown, { signal })
      drawer.addEventListener('pointermove', onPointerMove, { signal })
      drawer.addEventListener('pointerup', onPointerEnd, { signal })
      drawer.addEventListener('pointercancel', onPointerEnd, { signal })

      return function () {
        listeners.abort()
      }
    },
    [id, side]
  )

  return null
}
