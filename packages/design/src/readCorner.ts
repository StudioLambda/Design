/**
 * The corner of a box, on each axis, in CSS.
 */
export interface Corner {
  /**
   * How far the curve goes along the inline axis.
   */
  readonly inline: string

  /**
   * How far the curve goes along the block axis.
   */
  readonly block: string
}

/**
 * Reads how round a corner of an element is. When the element itself is
 * square, it looks at what fills it, such as the face of an Avatar or the
 * frame of an Image. The result is in units of the nearest size container,
 * which has to be as large as the element, so it still holds when the
 * element changes its size.
 *
 * @param element - The element to read.
 * @param placement - The corner, such as `top-end`.
 * @returns The radius on each axis, which is `0px` for a square corner.
 *
 * @example
 * const { inline, block } = readCorner(button, 'top-end')
 */
export function readCorner(element: HTMLElement, placement: string): Corner {
  const [side, edge] = placement.split('-')
  const property = `border-${side === 'top' ? 'start' : 'end'}-${edge}-radius`
  let box: Element | null = element

  while (box instanceof HTMLElement && fills(box, element)) {
    // One length for a circle, and two for an ellipse.
    const [inline = '0px', block = inline] = getComputedStyle(box)
      .getPropertyValue(property)
      .split(' ')

    if (Number.parseFloat(inline) > 0) {
      return { inline: toLimited(inline, 'cqw'), block: toLimited(block, 'cqh') }
    }

    box = box.firstElementChild
  }

  return { inline: '0px', block: '0px' }
}

function fills(box: HTMLElement, element: HTMLElement) {
  return box.offsetWidth === element.offsetWidth && box.offsetHeight === element.offsetHeight
}

/**
 * Keeps a radius within half of the box, as the browser does when it draws.
 */
function toLimited(radius: string, unit: 'cqw' | 'cqh') {
  return radius.endsWith('%')
    ? `${Math.min(Number.parseFloat(radius), 50)}${unit}`
    : `min(${radius}, 50cqmin)`
}
