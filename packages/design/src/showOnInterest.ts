/**
 * The elements of one kind, since only one of them shows at a time.
 */
export interface InterestGroup {
  /**
   * The last one that was shown. It may be closed by now.
   */
  element?: HTMLElement

  /**
   * When one of them was last closed, as `performance.now()` has it.
   */
  closedAt: number
}

/**
 * How long the pointer rests on a control before anything shows, in
 * milliseconds, so that crossing a toolbar does not flash them all.
 */
const showDelay = 400

/**
 * How long it outlives the pointer, in milliseconds. It is the
 * time to cross the gap from the control to it.
 */
const hideDelay = 150

/**
 * How long after one closes the next one shows at once, in
 * milliseconds. Someone who reads along a toolbar waits only the first time.
 */
const warmTime = 300

/**
 * Shows an element with `popover` while there is interest in a control:
 * the pointer rests on it, or it has the keyboard focus. It stays while
 * the pointer or the focus is in the element itself. Escape and a press
 * on the control close it, and touch never shows it. Tooltip uses it, and
 * Popover in the browsers that do not know `interestfor`.
 *
 * @param element - The element to show.
 * @param selector - Matches the controls it is for, now or later.
 * @param group - What the elements of its kind share, for one at a time.
 * @param onShow - Called with the control once it shows.
 * @returns A function that closes it and stops listening.
 *
 * @example
 * const stop = showOnInterest(tooltip, '[aria-describedby="hint"]', tooltips, placeAbove)
 */
export function showOnInterest(
  element: HTMLElement,
  selector: string,
  group: InterestGroup,
  onShow?: (control: HTMLElement) => void
) {
  const listeners = new AbortController()
  let control: Element | null = null
  let timer: ReturnType<typeof setTimeout> | undefined

  function findControl({ target }: Event) {
    return target instanceof Element ? target.closest(selector) : null
  }

  function hide() {
    clearTimeout(timer)

    if (element.matches(':popover-open')) {
      element.hidePopover()
      group.closedAt = performance.now()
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

    const isWarm =
      group.element?.matches(':popover-open') || performance.now() - group.closedAt < warmTime

    timer = setTimeout(
      function () {
        if (group.element?.matches(':popover-open')) {
          group.element.hidePopover()
        }

        control = next
        element.showPopover({ source: next })
        group.element = element
        onShow?.(next)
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
      if (
        !control?.matches(':hover, :focus-visible') &&
        !element.matches(':hover, :focus-within')
      ) {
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
}
