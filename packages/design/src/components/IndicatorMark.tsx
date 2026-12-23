'use client'

import { useState, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  PresenceContext,
  useReducedMotion,
  type Variants,
} from 'motion/react'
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
 * How the mark and the digits leave: faster than they come.
 */
const leave = { duration: 0.12 }

/**
 * Where the digits are before, during and after their turn. They move up
 * when the number rises, which is a direction of 1, and down when it
 * falls, which is -1. With 0 they stay in place and only fade.
 */
const digits: Variants = {
  before: (direction: number) => ({ opacity: 0, y: `${direction * 70}%` }),
  shown: { opacity: 1, y: '0%' },
  after: (direction: number) => ({ opacity: 0, y: `${direction * -70}%`, transition: leave }),
}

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
 *
 * It keeps the digits that leave itself, and not with AnimatePresence,
 * which would hold all of those that pass in a quick run of changes. Here
 * there are never more than two: the last ones and the new ones.
 */
function Mark({ count, icon }: Omit<IndicatorMarkProps, 'isShown'>) {
  const value = Number(count)
  const text = count === true ? '' : value > 99 ? '+99' : String(value)
  const [roll, setRoll] = useState({ value, direction: 1, faces: [{ id: 0, text }] })
  const isStill = useReducedMotion()
  const current = roll.faces[roll.faces.length - 1]

  if (text !== current.text) {
    setRoll({
      value,
      direction: value > roll.value ? 1 : -1,
      faces: [current, { id: current.id + 1, text }],
    })
  }

  function onAnimationComplete(variant: unknown) {
    if (variant === 'after') {
      setRoll((latest) => ({ ...latest, faces: latest.faces.slice(-1) }))
    }
  }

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
        {icon ||
          roll.faces.map((face) => (
            <motion.span
              key={face.id}
              className={styles.digits}
              custom={isStill ? 0 : roll.direction}
              variants={digits}
              initial={roll.faces.length === 1 ? false : 'before'}
              animate={face === current ? 'shown' : 'after'}
              onAnimationComplete={onAnimationComplete}>
              {face.text}
            </motion.span>
          ))}
      </PresenceContext>
    </motion.span>
  )
}
