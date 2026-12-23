import { type KeyboardEvent } from 'react'

/**
 * Moves focus between the items of a composite widget, such as tabs or
 * a menu, when an arrow key, Home or End is pressed. It goes around at
 * the ends. Only the order in the page counts, so keep disabled items
 * out of the selector.
 *
 * A key pressed with Alt, Control or Meta is left alone, because those
 * are shortcuts of the browser: Alt and an arrow go back a page.
 *
 * @param event - The key press, from a handler on the container.
 * @param selector - Matches the items that can take focus.
 * @param orientation - Which pair of arrow keys moves.
 * @returns The item that took focus, or `undefined` for any other key.
 *
 * @example
 * const item = moveFocus(event, '[role="tab"]:not(:disabled)', 'horizontal')
 */
export function moveFocus(
  event: KeyboardEvent<HTMLElement>,
  selector: string,
  orientation: 'horizontal' | 'vertical'
) {
  if (event.altKey || event.ctrlKey || event.metaKey) {
    return undefined
  }

  const items = [...event.currentTarget.querySelectorAll<HTMLElement>(selector)]
  const index = items.findIndex((item) => item === document.activeElement)
  const isReversed =
    orientation === 'horizontal' && getComputedStyle(event.currentTarget).direction === 'rtl'
  const [previous, next] =
    orientation === 'vertical'
      ? ['ArrowUp', 'ArrowDown']
      : isReversed
        ? ['ArrowRight', 'ArrowLeft']
        : ['ArrowLeft', 'ArrowRight']

  const target = {
    [previous]: items.at(index <= 0 ? -1 : index - 1),
    [next]: items[(index + 1) % items.length],
    Home: items[0],
    End: items.at(-1),
  }[event.key]

  if (target === undefined) {
    return undefined
  }

  event.preventDefault()
  target.focus()

  return target
}
