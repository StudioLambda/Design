/**
 * Makes a panel grow out of its anchor, and shrink back into it, by
 * putting the origin of its scale where the anchor is. It has to know
 * the final place, because a panel flips to the side that has room, and
 * CSS cannot tell which one that was.
 *
 * @param panel - The open popover.
 * @param anchor - The control it belongs to.
 *
 * @example
 * popover.showPopover({ source: button })
 * growFromAnchor(popover, button)
 */
export function growFromAnchor(panel: HTMLElement, anchor: Element) {
  const from = anchor.getBoundingClientRect()
  const to = panel.getBoundingClientRect()
  const isBelow = to.top + to.height / 2 > from.top + from.height / 2
  const middle = from.left + from.width / 2 - to.left
  const x = Math.max(0, Math.min(middle, to.width))

  panel.style.transformOrigin = `${x}px ${isBelow ? '0%' : '100%'}`
}
