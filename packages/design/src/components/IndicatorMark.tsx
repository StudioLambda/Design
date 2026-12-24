'use client'

import { useState, type ReactNode } from 'react'
import { RollingText } from 'design:components/RollingText'
import { usePresence } from 'design:hooks/usePresence'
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
 * Props for the IndicatorMark component.
 */
export interface IndicatorMarkProps {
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
 * Renders the mark of an Indicator, centred on the corner it is given.
 * It is internal, and apart from Indicator because only this part needs
 * JavaScript. With reduced motion, only the opacity changes over time.
 *
 * @param props - The number or the icon, and whether to show it.
 *
 * @example
 * const view = <IndicatorMark isShown={count > 0} count={count} />
 */
export function IndicatorMark({ isShown, count, icon }: IndicatorMarkProps) {
  const hasIcon = Boolean(icon)

  return (
    <>
      <Mark isShown={isShown && hasIcon} count={count} icon={icon} />
      <Mark isShown={isShown && !hasIcon} count={count} />
    </>
  )
}

/**
 * Renders the dot or the pill, which resizes to fit its text. It stays
 * until it is gone, with what it showed last.
 */
function Mark({ isShown, count, icon }: IndicatorMarkProps) {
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
