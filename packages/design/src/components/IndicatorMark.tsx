'use client'

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { RollingText } from 'design:components/RollingText'
import { usePresence } from 'design:hooks/usePresence'
import { readCorner } from 'design:readCorner'
import styles from './IndicatorMark.module.css'

/**
 * Size of the mark for each length of its text, from the plain dot to
 * `+99`. Known sizes need no measuring, so the server sends the right one.
 */
const sizes = [
  { width: '0.625rem', height: '0.625rem' },
  { width: '1.125rem', height: '1.125rem' },
  { width: '1.5rem', height: '1.125rem' },
  { width: '1.9375rem', height: '1.125rem' },
]

/**
 * Props for the Mark component.
 */
interface MarkProps {
  /**
   * Whether there is a mark. It comes in and leaves with an animation,
   * except on the first render.
   */
  readonly isShown: boolean

  /**
   * Number to show, or `true` for a plain dot.
   */
  readonly count: number | boolean

  /**
   * Icon to show in place of the number.
   */
  readonly icon?: ReactNode
}

/**
 * Props for the IndicatorMark component.
 */
export interface IndicatorMarkProps extends MarkProps {
  /**
   * Class of the point that the mark is placed on.
   */
  readonly className: string | undefined
}

/**
 * Renders the mark of an Indicator, on the corner of its element.
 * It is internal, and apart from Indicator because only this part needs
 * JavaScript. With reduced motion, only the opacity changes over time.
 *
 * @param props - The number or the icon, whether to show it, and where.
 *
 * @example
 * const view = <IndicatorMark className={styles.corner} isShown={count > 0} count={count} />
 */
export function IndicatorMark({ className, isShown, count, icon }: IndicatorMarkProps) {
  const hasIcon = Boolean(icon)
  const corner = useRef<HTMLSpanElement>(null)

  // After every render, since the element can be another one.
  useLayoutEffect(function () {
    const frame = corner.current?.parentElement
    const element = frame?.previousElementSibling

    if (element instanceof HTMLElement) {
      const radius = readCorner(element, frame?.dataset.placement ?? 'top-end')

      corner.current?.style.setProperty('--_radius-inline', radius.inline)
      corner.current?.style.setProperty('--_radius-block', radius.block)
    }
  })

  return (
    <span ref={corner} className={className}>
      <Mark isShown={isShown && hasIcon} count={count} icon={icon} />
      <Mark isShown={isShown && !hasIcon} count={count} />
    </span>
  )
}

/**
 * Renders the dot or the pill, which resizes to fit its text. It stays
 * until it is gone, with what it showed last.
 */
function Mark({ isShown, count, icon }: MarkProps) {
  const [last, setLast] = useState({ count, icon })
  const { phase, onTransitionEnd } = usePresence(isShown)

  if (isShown && (count !== last.count || icon !== last.icon)) {
    setLast({ count, icon })
  }

  if (phase === 'gone') {
    return null
  }

  const value = Number(last.count)
  const text = last.count === true ? '' : value > 99 ? '+99' : String(value)

  return (
    <span
      className={styles.root}
      data-icon={last.icon ? true : undefined}
      data-phase={phase}
      // A count is a whole number, so its text has at most three characters.
      style={last.icon ? undefined : sizes[text.length]}
      onTransitionEnd={onTransitionEnd}>
      {last.icon || <RollingText value={value} text={text} />}
    </span>
  )
}
