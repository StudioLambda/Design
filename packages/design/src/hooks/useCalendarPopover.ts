'use client'

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  type ToggleEvent,
} from 'react'

/**
 * Opens and closes the calendar of a date input. A press on the input
 * opens it and leaves the focus where it is, so the date can still be
 * typed. The button, Space, F4, and Alt with the down arrow open it and
 * move the focus to the day.
 *
 * A finger on the input gets the picker of the system instead, which the
 * browser opens by itself. Focus alone, or a script that fills the
 * input, opens nothing.
 *
 * @param rootReference - The element around the inputs, the button and the popover.
 * @param popoverReference - The popover, which has to be a manual one. An
 *   automatic one would close with each press on the input.
 * @returns How many times it was opened, a function that closes it, and
 *   the handlers of both elements.
 *
 * @example
 * const calendar = useCalendarPopover(rootReference, popoverReference)
 */
export function useCalendarPopover(
  rootReference: RefObject<HTMLElement | null>,
  popoverReference: RefObject<HTMLElement | null>
) {
  // Each opening gets a new calendar, at the current value and day. Before
  // the first one there is none, so the server never has to know the day.
  const [openings, setOpenings] = useState(0)
  const isTyping = useRef(false)
  const pointerType = useRef<string>(undefined)
  const returnTarget = useRef<HTMLElement>(null)

  useEffect(
    function () {
      function onPointerDown(event: PointerEvent) {
        if (event.target instanceof Node && !rootReference.current?.contains(event.target)) {
          popoverReference.current?.hidePopover()
        }
      }

      document.addEventListener('pointerdown', onPointerDown)

      return function () {
        document.removeEventListener('pointerdown', onPointerDown)
      }
    },
    [rootReference, popoverReference]
  )

  function isOpen() {
    return popoverReference.current?.matches(':popover-open') === true
  }

  function show() {
    // The whole box is the anchor, so the calendar is always in the same place.
    popoverReference.current?.showPopover({ source: rootReference.current ?? undefined })
  }

  function focusDay() {
    popoverReference.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()
  }

  /**
   * Closes the calendar, and gives the focus back if it was inside.
   */
  function close() {
    const focused = document.activeElement
    const isInside = popoverReference.current?.contains(focused) === true

    popoverReference.current?.hidePopover()

    // In Safari a pressed button takes no focus, so the body has it.
    if (isInside || focused === document.body) {
      returnTarget.current?.focus()
    }
  }

  function onPointerDown(event: ReactPointerEvent) {
    pointerType.current = event.pointerType
  }

  function onClick(event: MouseEvent) {
    const input = event.target
    const isPressed = pointerType.current !== undefined && pointerType.current !== 'touch'

    pointerType.current = undefined

    if (!(input instanceof HTMLInputElement) || !isPressed || input.disabled || input.readOnly) {
      return
    }

    // Safari and Firefox would open the calendar of the browser as well.
    event.preventDefault()

    if (!isOpen()) {
      isTyping.current = true
      show()
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isOpen()) {
      // Keeps a dialog around the input open.
      event.preventDefault()
      close()

      return
    }

    // The keys that open the calendar of the browser, which ours replaces.
    const isOpenKey =
      event.key === ' ' || event.key === 'F4' || (event.altKey && event.key === 'ArrowDown')

    if (!(event.target instanceof HTMLInputElement) || !isOpenKey) {
      return
    }

    event.preventDefault()

    if (isOpen()) {
      focusDay()
    } else if (!event.target.readOnly) {
      show()
    }
  }

  function onBlur(event: FocusEvent) {
    // Without a target the whole window lost focus, and will get it back.
    if (event.relatedTarget !== null && !event.currentTarget.contains(event.relatedTarget)) {
      popoverReference.current?.hidePopover()
    }
  }

  function onBeforeToggle(event: ToggleEvent) {
    if (event.newState !== 'open') {
      return
    }

    const focused = document.activeElement

    returnTarget.current =
      focused instanceof HTMLElement && rootReference.current?.contains(focused)
        ? focused
        : (rootReference.current?.querySelector('button') ?? null)

    setOpenings(openings + 1)
  }

  function onToggle(event: ToggleEvent) {
    if (event.newState === 'open' && !isTyping.current) {
      focusDay()
    }

    isTyping.current = false
  }

  return {
    openings,
    close,
    rootHandlers: { onPointerDown, onClick, onKeyDown, onBlur },
    popoverHandlers: { onBeforeToggle, onToggle },
  }
}
