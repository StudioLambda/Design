'use client'

import { useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import styles from './RollingText.module.css'

/**
 * Where a text is before, during and after its turn. It moves up when the
 * number rises, which is a direction of 1, and down when it falls, which is
 * -1. With 0 it stays in place and only fades. It leaves faster than it comes.
 */
const faceVariants: Variants = {
  before: (direction: number) => ({ opacity: 0, y: `${direction * 70}%` }),
  shown: { opacity: 1, y: '0%' },
  after: (direction: number) => ({
    opacity: 0,
    y: `${direction * -70}%`,
    transition: { duration: 0.12 },
  }),
}

/**
 * Props for the RollingText component.
 */
export interface RollingTextProps {
  /**
   * The number behind the text. Whether it rises or falls decides where the
   * new text comes from.
   */
  readonly value: number

  /**
   * What to show: the number, or one digit of it.
   */
  readonly text: string
}

/**
 * Renders a text that rolls out when it changes, while the new one rolls in.
 * The first one is just there. It is internal: IndicatorMark uses it for a
 * count, and AnimatedNumber for each digit. The spring comes from the
 * MotionConfig around it.
 *
 * It keeps the text that leaves itself, and not with AnimatePresence, which
 * would hold all of those that pass in a quick run of changes. Here there
 * are never more than two: the last one and the new one.
 *
 * @param props - The number and its text.
 *
 * @example
 * const view = <RollingText value={count} text={String(count)} />
 */
export function RollingText({ value, text }: RollingTextProps) {
  const [roll, setRoll] = useState({ value, direction: 1, faces: [{ id: 0, text }] })
  const isStill = useReducedMotion()
  const current = roll.faces[roll.faces.length - 1]

  // The value can change without the text, and the next direction counts from it.
  if (value !== roll.value || text !== current.text) {
    setRoll({
      value,
      direction: value > roll.value ? 1 : -1,
      faces: text === current.text ? roll.faces : [current, { id: current.id + 1, text }],
    })
  }

  function onAnimationComplete(variant: unknown) {
    if (variant === 'after') {
      setRoll((latest) => ({ ...latest, faces: latest.faces.slice(-1) }))
    }
  }

  return (
    <span className={styles.root}>
      {roll.faces.map((face) => (
        <motion.span
          key={face.id}
          className={styles.face}
          custom={isStill ? 0 : roll.direction}
          variants={faceVariants}
          initial={roll.faces.length === 1 ? false : 'before'}
          animate={face === current ? 'shown' : 'after'}
          onAnimationComplete={onAnimationComplete}>
          {face.text}
        </motion.span>
      ))}
    </span>
  )
}
