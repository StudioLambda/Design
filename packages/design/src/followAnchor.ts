/**
 * Space between a panel and its anchor, and the least one to the edges
 * of the screen. The same as `--eds-space-small`.
 */
const gap = 8

/**
 * Keeps a panel in the top layer beside its anchor until it closes, in
 * a browser without anchor positioning. In the others it does nothing,
 * because the stylesheet places the panel.
 *
 * It reads `--_area`, as the stylesheet does, to line up the panel with
 * the start or the end of the anchor. The width of the anchor goes in
 * `--_anchor-width`.
 *
 * @param panel - The open popover.
 * @param anchor - The control it belongs to.
 * @param side - Where it goes while there is room.
 *
 * @example
 * popover.showPopover({ source: button })
 * followAnchor(popover, button, 'below')
 */
export function followAnchor(panel: HTMLElement, anchor: Element, side: 'above' | 'below') {
  if (CSS.supports('position-area', 'block-end')) {
    return
  }

  const listeners = new AbortController()
  const { signal } = listeners

  function place() {
    const box = anchor.getBoundingClientRect()

    // First, because the width of the panel can depend on it.
    panel.style.setProperty('--_anchor-width', `${box.width}px`)

    const { direction, edge } = readStyle(panel)
    const { offsetWidth: width, offsetHeight: height } = panel
    const above = box.top - gap - height
    const below = box.bottom + gap
    const fitsAbove = above >= gap
    const fitsBelow = below + height <= innerHeight - gap
    const isAbove = side === 'above' ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove

    const left = {
      center: box.left + (box.width - width) / 2,
      start: direction === 'rtl' ? box.right - width : box.left,
      end: direction === 'rtl' ? box.left : box.right - width,
    }[edge]

    panel.style.margin = '0'
    panel.style.inset = `${clamp(isAbove ? above : below, innerHeight - height)}px auto auto ${clamp(left, innerWidth - width)}px`
  }

  const observer = new ResizeObserver(place)

  function onToggle(event: ToggleEvent) {
    if (event.newState === 'closed') {
      listeners.abort()
      observer.disconnect()
    }
  }

  place()
  observer.observe(panel)
  panel.addEventListener('toggle', onToggle, { signal })
  addEventListener('resize', place, { signal })
  // It does not bubble, so it is caught on its way down.
  addEventListener('scroll', place, { signal, capture: true, passive: true })
}

function readStyle(panel: HTMLElement) {
  const style = getComputedStyle(panel)
  const area = style.getPropertyValue('--_area')

  // A panel that spans towards the end starts where the anchor does.
  const edge = area.includes('span-inline-end')
    ? 'start'
    : area.includes('span-inline-start')
      ? 'end'
      : 'center'

  return { direction: style.direction, edge } as const
}

function clamp(position: number, limit: number) {
  return Math.max(gap, Math.min(position, limit - gap))
}
