'use client'

import { useId, useState, type KeyboardEvent } from 'react'

/**
 * Options for the useListbox hook.
 */
export interface UseListboxOptions {
  /**
   * How many items the list shows, across all of its groups.
   */
  readonly count: number

  /**
   * Whether the list still belongs to an earlier text. Enter does
   * nothing until it catches up, so nobody chooses what they did not see.
   */
  readonly isBusy: boolean
}

/**
 * Keeps track of the active item of a Listbox while focus stays in a
 * text input. The input points at the item with `aria-activedescendant`.
 * One item is always active, so Enter chooses the best match at once.
 *
 * Only the up and down arrows and Enter are handled. Home, End and the
 * other arrows keep their meaning in the text.
 *
 * @param options - The number of items, and whether they are out of date.
 * @returns The ids, the active item, and the handler for the input.
 *
 * @example
 * const listbox = useListbox({ count: items.length, isBusy: false })
 */
export function useListbox({ count, isBusy }: UseListboxOptions) {
  const id = useId()
  const [index, setActiveIndex] = useState(0)

  // The list can get shorter at any time. Without items this is -1.
  const activeIndex = Math.min(index, count - 1)

  function getItemId(itemIndex: number) {
    return `${id}-${itemIndex}`
  }

  /**
   * Goes back to the first item, for a new text.
   */
  function reset() {
    setActiveIndex(0)
    document.getElementById(id)?.scrollTo(0, 0)
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    // While composing, these keys belong to the input method.
    if (event.nativeEvent.isComposing) {
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()

      // A click, so that a link is followed as if it had been pressed.
      if (!isBusy) {
        document.getElementById(getItemId(activeIndex))?.click()
      }
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return
    }

    event.preventDefault()

    if (count === 0) {
      return
    }

    const next = (activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + count) % count

    setActiveIndex(next)
    document.getElementById(getItemId(next))?.scrollIntoView({ block: 'nearest' })
  }

  return {
    id,
    activeIndex,
    activeId: activeIndex === -1 ? undefined : getItemId(activeIndex),
    setActiveIndex,
    getItemId,
    reset,
    onKeyDown,
  }
}
