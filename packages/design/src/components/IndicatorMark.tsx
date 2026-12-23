'use client'

import { type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  PresenceContext,
  useReducedMotion,
} from 'motion/react'
import { RollingText } from 'design:components/RollingText'
import { glide } from 'design:springs'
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
 * How the mark leaves: faster than it comes.
 */
const leave = { duration: 0.12 }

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
  return (
    <MotionConfig transition={glide} reducedMotion="user">
      {/* What leaves keeps its last count, since AnimatePresence holds the old element. */}
      <AnimatePresence initial={false}>
        {isShown && <Mark key={icon ? 'icon' : 'count'} count={count} icon={icon} />}
      </AnimatePresence>
    </MotionConfig>
  )
}

/**
 * Renders the dot or the pill, which resizes to fit its text.
 */
function Mark({ count, icon }: Omit<IndicatorMarkProps, 'isShown'>) {
  const value = Number(count)
  const text = count === true ? '' : value > 99 ? '+99' : String(value)
  const isStill = useReducedMotion()
  // A count is a whole number, so its text has at most three characters.
  const size = icon ? undefined : sizes[text.length]
  // Reduced motion makes a scale jump to its end, so a mark that shrinks would not fade.
  const hidden = isStill ? { opacity: 0 } : { opacity: 0, scale: 0 }

  return (
    <motion.span
      className={styles.root}
      data-icon={icon ? true : undefined}
      initial={{ ...size, ...hidden }}
      animate={{ ...size, opacity: 1, scale: 1 }}
      exit={{ ...hidden, transition: leave }}>
      {/* The AnimatePresence around the mark also stops what mounts later inside it from coming in. */}
      <PresenceContext value={null}>
        {icon || <RollingText value={value} text={text} />}
      </PresenceContext>
    </motion.span>
  )
}
