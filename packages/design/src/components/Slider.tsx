'use client'

import {
  use,
  useId,
  useRef,
  type ComponentProps,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { RangeInput } from 'design:components/RangeInput'
import { SliderTrack } from 'design:components/SliderTrack'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Slider.module.css'

/**
 * What a Slider holds: a number, or the lower and the higher end of a
 * range.
 *
 * @example
 * const prices: SliderValue = [20, 80]
 */
export type SliderValue = number | readonly [number, number]

/**
 * Props for the Slider component, extending the native input attributes,
 * including `ref`. `Value` follows from the value: a number, or a pair for
 * a range. With a range the attributes go on both inputs, and the `id`
 * and the `ref` on the first.
 *
 * @example
 * const props: SliderProps = { name: 'volume', defaultValue: 40 }
 * const view = <Slider {...props} />
 */
export interface SliderProps<Value extends SliderValue = number> extends Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
> {
  /**
   * How large the thumb, the track and the number are. On a touch screen a
   * small one can still be pressed over 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Slider size="small" aria-label="Volume" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The number or the pair, when the caller keeps it.
   *
   * @example
   * const view = <Slider value={volume} onChange={setVolume} />
   */
  readonly value?: Value

  /**
   * The first number, when the component keeps it. A pair makes it a
   * range. Resetting the form goes back to it. Defaults to `min`.
   *
   * @example
   * const view = <Slider name="price" defaultValue={[20, 80]} />
   */
  readonly defaultValue?: Value

  /**
   * Called with the number or the pair while a thumb moves, and not with
   * an event. The first of a pair is never higher than the second.
   *
   * @example
   * const view = <Slider value={volume} onChange={setVolume} />
   */
  readonly onChange?: (value: Value extends number ? number : readonly [number, number]) => void

  /**
   * The lowest number. Defaults to 0.
   *
   * @example
   * const view = <Slider name="size" min={12} max={24} />
   */
  readonly min?: number

  /**
   * The highest number. Defaults to 100.
   *
   * @example
   * const view = <Slider name="size" min={12} max={24} />
   */
  readonly max?: number

  /**
   * How far each key press goes. Defaults to 1.
   *
   * @example
   * const view = <Slider name="price" max={1000} step={50} />
   */
  readonly step?: number

  /**
   * How the numbers are written, as options of `Intl.NumberFormat`.
   * Defaults to plain numbers.
   *
   * @example
   * const view = <Slider max={1} step={0.01} format={{ style: 'percent' }} />
   */
  readonly format?: Intl.NumberFormatOptions

  /**
   * Language of the numbers. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <Slider name="price" locale="ca" />
   */
  readonly locale?: string

  /**
   * Accessible name of the thumb with the lower number of a range.
   * Defaults to `From`.
   *
   * @example
   * const view = <Slider defaultValue={[20, 80]} startLabel="Des de" endLabel="Fins a" />
   */
  readonly startLabel?: string

  /**
   * Accessible name of the thumb with the higher number of a range.
   * Defaults to `To`.
   *
   * @example
   * const view = <Slider defaultValue={[20, 80]} startLabel="Des de" endLabel="Fins a" />
   */
  readonly endLabel?: string
}

/**
 * Renders a native range input with its number beside it, or two for the
 * ends of a range. The keys, the touch and the submission come from the
 * browser. Use it when the place on the track says more than the exact
 * number, and a NumberField when the number matters. With 50 steps or
 * fewer, the bar has a mark for each.
 *
 * In a range one thumb cannot pass the other, and a press on the track
 * moves the nearest. A form gets both numbers under `name`, to read with
 * `formData.getAll`.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the inputs.
 *
 * @param props - Native input attributes, the number or the pair, and the limits.
 *
 * @example
 * const view = <Field label="Volume" name="volume"><Slider defaultValue={40} /></Field>
 *
 * @example
 * const view = <Field label="Price" name="price"><Slider defaultValue={[20, 80]} /></Field>
 */
export function Slider<Value extends SliderValue = number>({
  size = 'medium',
  value,
  min = 0,
  max = 100,
  defaultValue,
  onChange,
  step = 1,
  format,
  locale = 'en',
  startLabel = 'From',
  endLabel = 'To',
  className,
  style,
  id,
  ref,
  'aria-label': ariaLabel,
  ...props
}: SliderProps<Value>) {
  const field = use(FieldContext)
  const ownId = useId()
  const resolvedId = id ?? field?.control.id ?? ownId
  const rootReference = useRef<HTMLDivElement>(null)
  const firstValue: SliderValue = defaultValue ?? min
  const [resolvedValue, setValue] = useControlled<SliderValue>({
    value,
    defaultValue: firstValue,
    // A thumb gives back the kind of value that it got.
    onChange: onChange as ((value: SliderValue) => void) | undefined,
  })
  const isRange = typeof resolvedValue !== 'number'
  const [start, end] = isRange ? resolvedValue : [min, resolvedValue]
  const numberFormat = new Intl.NumberFormat(locale, format)
  const span = max - min || 1

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(firstValue)
    }
  })

  function changeStart(next: number) {
    setValue([Math.min(next, end), end])
  }

  function changeEnd(next: number) {
    setValue(isRange ? [start, Math.max(next, start)] : next)
  }

  // Only the thumbs of a range take the pointer, so this is a press on its track.
  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (props.disabled || event.button !== 0 || event.target !== event.currentTarget) {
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

  const common = { ...field?.control, ...props, min, max, step, className: styles.input }

  // The widest number, so that the track keeps its length.
  const longest = [min, max].map((limit) => numberFormat.format(limit).length)

  return (
    <div
      ref={rootReference}
      className={joinClassNames(styles.root, className)}
      style={style}
      data-range={isRange || undefined}
      data-size={size}
      role={isRange ? 'group' : undefined}
      aria-label={isRange ? ariaLabel : undefined}
      aria-labelledby={isRange && ariaLabel === undefined ? field?.labelId : undefined}>
      <SliderTrack
        className={styles.track}
        start={(start - min) / span}
        end={(end - min) / span}
        step={step / span}
        onPointerDown={isRange ? onPointerDown : undefined}>
        {isRange && (
          <RangeInput
            {...common}
            ref={ref}
            id={resolvedId}
            // At the end of the track both thumbs meet, and this is the one that can still move.
            style={{ zIndex: start - min > span / 2 ? 1 : undefined }}
            aria-label={startLabel}
            aria-valuetext={numberFormat.format(start)}
            value={start}
            onChange={changeStart}
          />
        )}
        <RangeInput
          aria-valuetext={numberFormat.format(end)}
          {...common}
          ref={isRange ? undefined : ref}
          id={isRange ? undefined : resolvedId}
          aria-label={isRange ? endLabel : ariaLabel}
          value={end}
          onChange={changeEnd}
        />
      </SliderTrack>
      {isRange ? (
        <div className={styles.output} aria-hidden="true">
          <span>{numberFormat.format(start)}</span>
          <span>{numberFormat.format(end)}</span>
        </div>
      ) : (
        // Not a live region, because the input already says each new number.
        <output
          className={styles.output}
          htmlFor={resolvedId}
          aria-live="off"
          style={{ minWidth: `${Math.max(...longest)}ch` }}>
          {numberFormat.format(end)}
        </output>
      )}
    </div>
  )
}
