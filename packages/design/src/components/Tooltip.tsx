'use client'

import { useEffect, type ComponentProps } from 'react'
import { followAnchor } from 'design:followAnchor'
import { growFromAnchor } from 'design:growFromAnchor'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Tooltip.module.css'

/**
 * How long the pointer rests on a control before its tooltip shows, in
 * milliseconds, so that crossing a toolbar does not flash them all.
 */
const showDelay = 400

/**
 * How long a tooltip outlives the pointer, in milliseconds. It is the
 * time to cross the gap from the control to the tooltip.
 */
const hideDelay = 150

/**
 * How long after one tooltip closes the next one shows at once, in
 * milliseconds. Someone who reads along a toolbar waits only the first time.
 */
const warmTime = 300

/**
 * The tooltip on screen, for all of them, since only one shows at a time.
 */
const shown: { hide?: () => void; closedAt: number } = { closedAt: -Infinity }

/**
 * Props for the Tooltip component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: TooltipProps = { id: 'archive-hint', children: 'You can undo this' }
 * const view = <Tooltip {...props} />
 */
export interface TooltipProps extends ComponentProps<'div'> {
  /**
   * What the control names in its `aria-describedby`. That attribute is
   * the only link between the two, so the tooltip can be anywhere on the
   * page, and several controls can share one.
   *
   * @example
   * const view = <Tooltip id="archive-hint">You can undo this</Tooltip>
   */
  readonly id: string
}

/**
 * Renders a short description of a control, which shows on hover and on
 * keyboard focus. It stays while the pointer is on it, and Escape closes
 * it without closing the dialog around it.
 *
 * Touch never shows it, so it may only add to what the page already
 * says. The text is in the server HTML, where screen readers find it
 * whether it shows or not. A control with `disabled` gets no events, so
 * use `aria-disabled` for one that has to explain itself.
 *
 * @param props - Native `div` attributes and the id.
 *
 * @example
 * const view = (
 *   <>
 *     <Button aria-describedby="archive-hint">Archive</Button>
 *     <Tooltip id="archive-hint">You can undo this</Tooltip>
 *   </>
 * )
 */
export function Tooltip({ id, className, ...props }: TooltipProps) {
  useEffect(
    function () {
      const tooltip = document.getElementById(id)

      if (tooltip === null) {
        return
      }

      const element = tooltip
      const listeners = new AbortController()
      let control: Element | null = null
      let timer: ReturnType<typeof setTimeout> | undefined

      function findControl({ target }: Event) {
        return target instanceof Element
          ? target.closest(`[aria-describedby~="${CSS.escape(id)}"]`)
          : null
      }

      function hide() {
        clearTimeout(timer)

        if (element.matches(':popover-open')) {
          element.hidePopover()
          shown.hide = undefined
          shown.closedAt = performance.now()
        }
      }

      function onEnter(event: PointerEvent | FocusEvent) {
        // A control that was removed fires no event of its own.
        if (control?.isConnected === false) {
          hide()
        }

        const next = findControl(event)

        if (!(next instanceof HTMLElement)) {
          return
        }

        // A tap also focuses, and a text field then matches :focus-visible.
        const isWanted =
          event instanceof PointerEvent
            ? event.pointerType !== 'touch'
            : next.matches(':focus-visible') && matchMedia('(any-hover: hover)').matches

        if (!isWanted) {
          return
        }

        clearTimeout(timer)

        if (next === control && element.matches(':popover-open')) {
          return
        }

        const isWarm = shown.hide !== undefined || performance.now() - shown.closedAt < warmTime

        timer = setTimeout(
          function () {
            shown.hide?.()
            control = next
            element.showPopover({ source: next })
            shown.hide = hide
            followAnchor(element, next, 'above')
            growFromAnchor(element, next)
          },
          event instanceof PointerEvent && !isWarm ? showDelay : 0
        )
      }

      function onLeave(event: Event) {
        if (findControl(event) === null && !element.contains(event.target as Node)) {
          return
        }

        clearTimeout(timer)

        timer = setTimeout(function () {
          // Either the pointer or the focus is enough to keep it.
          if (!control?.matches(':hover, :focus-visible') && !element.matches(':hover')) {
            hide()
          }
        }, hideDelay)
      }

      function onPointerDown(event: Event) {
        if (findControl(event) !== null) {
          hide()
        }
      }

      function onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape' && element.matches(':popover-open')) {
          // The key is spent here, so a dialog around the control stays open.
          event.preventDefault()
          event.stopPropagation()
          hide()
        }
      }

      const { signal } = listeners

      document.addEventListener('pointerover', onEnter, { signal })
      document.addEventListener('focusin', onEnter, { signal })
      document.addEventListener('pointerout', onLeave, { signal })
      document.addEventListener('focusout', onLeave, { signal })
      document.addEventListener('pointerdown', onPointerDown, { signal })
      document.addEventListener('keydown', onKeyDown, { signal, capture: true })

      return function () {
        listeners.abort()
        hide()
      }
    },
    [id]
  )

  return (
    <div
      id={id}
      role="tooltip"
      popover="manual"
      className={joinClassNames(styles.root, className)}
      {...props}
    />
  )
}
