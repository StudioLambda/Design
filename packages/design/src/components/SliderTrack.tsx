'use client'

import { type ComponentProps, type CSSProperties } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './SliderTrack.module.css'

/**
 * The most steps that get a mark. With more, the marks would run into
 * each other, and the thumb seems to move freely anyway.
 */
const maxMarks = 50

/**
 * Props for the SliderTrack component, extending the native `div`
 * attributes, including `ref`.
 */
export interface SliderTrackProps extends ComponentProps<'div'> {
  /**
   * Where the filled part starts, from 0 to 1.
   */
  readonly start: number

  /**
   * Where the filled part ends, from 0 to 1.
   */
  readonly end: number

  /**
   * How much of the track one step is, from 0 to 1. It is not a number
   * when any value is valid.
   */
  readonly step: number
}

/**
 * Renders the bar of a slider, with a mark for each step, below the
 * inputs in `children`. It is internal: Slider and RangeSlider share it.
 *
 * @param props - Native `div` attributes, the filled part and the step.
 */
export function SliderTrack({ start, end, step, className, children, ...props }: SliderTrackProps) {
  // The last step can end before the track does. Rounding hides the error of a decimal step.
  const steps = Math.floor(Number((1 / step).toFixed(6)))
  const hasMarks = steps > 1 && steps <= maxMarks

  return (
    <div
      {...props}
      className={joinClassNames(styles.root, className)}
      style={
        {
          '--_start': start,
          '--_end': end,
          '--_step': step,
          '--_marks': steps + 1,
        } as CSSProperties
      }>
      <div className={styles.bar} />
      {hasMarks && <div className={styles.marks} />}
      {children}
    </div>
  )
}
