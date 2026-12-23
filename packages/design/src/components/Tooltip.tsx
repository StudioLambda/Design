'use client'

import { useEffect, type ComponentProps } from 'react'
import { followAnchor } from 'design:followAnchor'
import { growFromAnchor } from 'design:growFromAnchor'
import { joinClassNames } from 'design:joinClassNames'
import { showOnInterest, type InterestGroup } from 'design:showOnInterest'
import styles from './Tooltip.module.css'

/**
 * All tooltips, since only one shows at a time.
 */
const tooltips: InterestGroup = { closedAt: -Infinity }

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
        return undefined
      }

      const selector = `[aria-describedby~="${CSS.escape(id)}"]`

      return showOnInterest(tooltip, selector, tooltips, function (control) {
        followAnchor(tooltip, control, 'above')
        growFromAnchor(tooltip, control)
      })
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
