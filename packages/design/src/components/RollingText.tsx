'use client'

import { useState, type CSSProperties, type TransitionEvent } from 'react'
import styles from './RollingText.module.css'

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
 * count, and AnimatedNumber for each digit.
 *
 * It keeps the text that leaves until it is gone. In a quick run of changes
 * there are never more than two: the last one and the new one.
 *
 * @param props - The number and its text.
 *
 * @example
 * const view = <RollingText value={count} text={String(count)} />
 */
export function RollingText({ value, text }: RollingTextProps) {
  const [roll, setRoll] = useState({ value, direction: 1, faces: [{ id: 0, text }] })
  const current = roll.faces[roll.faces.length - 1]

  // The value can change without the text, and the next direction counts from it.
  if (value !== roll.value || text !== current.text) {
    setRoll({
      value,
      direction: value > roll.value ? 1 : -1,
      faces: text === current.text ? roll.faces : [current, { id: current.id + 1, text }],
    })
  }

  function onTransitionEnd(event: TransitionEvent<HTMLSpanElement>) {
    if (event.propertyName === 'opacity' && 'leaving' in event.currentTarget.dataset) {
      setRoll((latest) => ({ ...latest, faces: latest.faces.slice(-1) }))
    }
  }

  return (
    <span className={styles.root} style={{ '--_direction': roll.direction } as CSSProperties}>
      {roll.faces.map((face) => (
        <span
          key={face.id}
          className={styles.face}
          // The first one is there already.
          data-entering={face.id > 0 || undefined}
          data-leaving={face !== current || undefined}
          onTransitionEnd={onTransitionEnd}>
          {face.text}
        </span>
      ))}
    </span>
  )
}
