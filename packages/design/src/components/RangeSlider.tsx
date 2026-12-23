'use client'

import { use, useRef, type ComponentProps, type PointerEvent as ReactPointerEvent } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { RangeInput } from 'design:components/RangeInput'
import { SliderTrack } from 'design:components/SliderTrack'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './RangeSlider.module.css'

/**
 * Props for the RangeSlider component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: RangeSliderProps = { 'aria-label': 'Price', 'defaultValue': [20, 80] }
 * const view = <RangeSlider {...props} />
 */
export interface RangeSliderProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange' | 'role'
> {
  /**
   * The lower and the higher number, when the caller keeps them.
   *
   * @example
   * const view = <RangeSlider value={prices} onChange={setPrices} />
   */
  readonly value?: readonly [number, number]

  /**
   * The first two numbers, when the component keeps them. Resetting the
   * form goes back to them. Defaults to `min` and `max`.
   *
   * @example
   * const view = <RangeSlider defaultValue={[20, 80]} />
   */
  readonly defaultValue?: readonly [number, number]

  /**
   * Called with both numbers while a thumb moves. The first is never
   * higher than the second.
   *
   * @example
   * const view = <RangeSlider value={prices} onChange={setPrices} />
   */
  readonly onChange?: (value: readonly [number, number]) => void

  /**
   * The lowest number. Defaults to 0.
   *
   * @example
   * const view = <RangeSlider min={12} max={24} />
   */
  readonly min?: number

  /**
   * The highest number. Defaults to 100.
   *
   * @example
   * const view = <RangeSlider min={12} max={24} />
   */
  readonly max?: number

  /**
   * How far each key press goes. Defaults to 1.
   *
   * @example
   * const view = <RangeSlider max={1000} step={50} />
   */
  readonly step?: number

  /**
   * Name in the submitted data, which has it twice: the lower number and
   * then the higher one. Defaults to the name of the Field around.
   *
   * @example
   * const view = <RangeSlider name="price" />
   */
  readonly name?: string

  /**
   * Whether it cannot be used. Defaults to `false`.
   *
   * @example
   * const view = <RangeSlider disabled />
   */
  readonly disabled?: boolean

  /**
   * How the numbers are written, as options of `Intl.NumberFormat`.
   * Defaults to plain numbers.
   *
   * @example
   * const view = <RangeSlider format={{ style: 'currency', currency: 'EUR' }} />
   */
  readonly format?: Intl.NumberFormatOptions

  /**
   * Language of the numbers. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <RangeSlider locale="ca" />
   */
  readonly locale?: string

  /**
   * Accessible name of the thumb with the lower number. Defaults to `From`.
   *
   * @example
   * const view = <RangeSlider startLabel="Des de" endLabel="Fins a" />
   */
  readonly startLabel?: string

  /**
   * Accessible name of the thumb with the higher number. Defaults to `To`.
   *
   * @example
   * const view = <RangeSlider startLabel="Des de" endLabel="Fins a" />
   */
  readonly endLabel?: string
}

/**
 * Renders a slider with two thumbs, for the ends of a range. Each thumb
 * is a native input. One cannot pass the other, and a press on the track
 * moves the nearest. With 50 steps or fewer, the bar has a mark for each.
 *
 * Name it with a `Field` or `aria-label`.
 *
 * @param props - Native `div` attributes, the two numbers and the limits.
 *
 * @example
 * const view = <Field label="Price" name="price"><RangeSlider defaultValue={[20, 80]} /></Field>
 */
export function RangeSlider({
  value,
  min = 0,
  max = 100,
  defaultValue = [min, max],
  onChange,
  step = 1,
  name,
  disabled,
  format,
  locale = 'en',
  startLabel = 'From',
  endLabel = 'To',
  className,
  ...props
}: RangeSliderProps) {
  const field = use(FieldContext)
  const trackReference = useRef<HTMLDivElement>(null)
  const [[start, end], setValue] = useControlled({ value, defaultValue, onChange })
  const numberFormat = new Intl.NumberFormat(locale, format)
  const span = max - min || 1

  useFormReset(trackReference, function () {
    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  function changeStart(next: number) {
    setValue([Math.min(next, end), end])
  }

  function changeEnd(next: number) {
    setValue([start, Math.max(next, start)])
  }

  // Only the thumbs of the inputs take the pointer, so this is a press on the track.
  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (disabled || event.button !== 0 || event.target !== event.currentTarget) {
      return
    }

    const { left, width } = event.currentTarget.getBoundingClientRect()
    const isReversed = getComputedStyle(event.currentTarget).direction === 'rtl'
    const distance = Math.max(0, Math.min((event.clientX - left) / width, 1))
    const steps = Math.round(((isReversed ? 1 - distance : distance) * span) / step)
    const next = Math.min(min + steps * step, max)

    if (Math.abs(next - start) < Math.abs(next - end) || next < start) {
      changeStart(next)
    } else {
      changeEnd(next)
    }
  }

  const common = {
    'min': min,
    'max': max,
    'step': step,
    'disabled': disabled,
    'name': name ?? field?.control.name,
    'className': styles.input,
    'aria-describedby': field?.control['aria-describedby'],
  }

  return (
    <div
      role="group"
      aria-labelledby={props['aria-label'] === undefined ? field?.labelId : undefined}
      className={joinClassNames(styles.root, className)}
      {...props}>
      <SliderTrack
        ref={trackReference}
        className={styles.track}
        start={(start - min) / span}
        end={(end - min) / span}
        step={step / span}
        onPointerDown={onPointerDown}>
        <RangeInput
          {...common}
          // At the end of the track both thumbs meet, and this is the one that can still move.
          style={{ zIndex: start - min > span / 2 ? 1 : undefined }}
          aria-label={startLabel}
          aria-valuetext={numberFormat.format(start)}
          value={start}
          onChange={changeStart}
        />
        <RangeInput
          {...common}
          aria-label={endLabel}
          aria-valuetext={numberFormat.format(end)}
          value={end}
          onChange={changeEnd}
        />
      </SliderTrack>
      <div className={styles.output} aria-hidden="true">
        <span>{numberFormat.format(start)}</span>
        <span>{numberFormat.format(end)}</span>
      </div>
    </div>
  )
}
