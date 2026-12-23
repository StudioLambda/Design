'use client'

import { type ChangeEvent, type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './RangeInput.module.css'

/**
 * Props for the RangeInput component, extending the native input
 * attributes, including `ref`.
 */
export interface RangeInputProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
> {
  /**
   * Where the thumb is.
   */
  readonly value: number

  /**
   * The value at the start of the track.
   */
  readonly min: number

  /**
   * The value at the end of the track.
   */
  readonly max: number

  /**
   * Called with the new value while the thumb moves.
   */
  readonly onChange: (value: number) => void
}

/**
 * Renders a native range input in the look of the library. It is
 * internal: Slider, RangeSlider and ColorPicker share it. The track
 * belongs to them, and here there is only the thumb.
 *
 * @param props - Native input attributes, the value and its limits.
 */
export function RangeInput({ value, min, max, onChange, className, ...props }: RangeInputProps) {
  function onInput(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.valueAsNumber)
  }

  return (
    <input
      {...props}
      type="range"
      className={joinClassNames(styles.root, className)}
      min={min}
      max={max}
      value={value}
      onChange={onInput}
    />
  )
}
