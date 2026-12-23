'use client'

import { use, useId, useRef, type ComponentProps } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { RangeInput } from 'design:components/RangeInput'
import { SliderTrack } from 'design:components/SliderTrack'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Slider.module.css'

/**
 * Props for the Slider component, extending the native input attributes,
 * including `ref`.
 *
 * @example
 * const props: SliderProps = { name: 'volume', defaultValue: 40 }
 * const view = <Slider {...props} />
 */
export interface SliderProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
> {
  /**
   * The number, when the caller keeps it.
   *
   * @example
   * const view = <Slider value={volume} onChange={setVolume} />
   */
  readonly value?: number

  /**
   * The first number, when the component keeps it. Resetting the form
   * goes back to it. Defaults to `min`.
   *
   * @example
   * const view = <Slider name="volume" defaultValue={40} />
   */
  readonly defaultValue?: number

  /**
   * Called with the number while the thumb moves, and not with an event.
   *
   * @example
   * const view = <Slider value={volume} onChange={setVolume} />
   */
  readonly onChange?: (value: number) => void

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
   * How the number is written, as options of `Intl.NumberFormat`.
   * Defaults to a plain number.
   *
   * @example
   * const view = <Slider max={1} step={0.01} format={{ style: 'percent' }} />
   */
  readonly format?: Intl.NumberFormatOptions

  /**
   * Language of the number. The server cannot know the one of the
   * visitor, so it defaults to `en`.
   *
   * @example
   * const view = <Slider name="price" locale="ca" />
   */
  readonly locale?: string
}

/**
 * Renders a native range input with its number beside it. The keys, the
 * touch and the submission come from the browser. Use it when the place
 * on the track says more than the exact number, and a NumberField when
 * the number matters. With 50 steps or fewer, the bar has a mark for each.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the input.
 *
 * @param props - Native input attributes, the number and its limits.
 *
 * @example
 * const view = <Field label="Volume" name="volume"><Slider defaultValue={40} /></Field>
 */
export function Slider({
  value,
  min = 0,
  max = 100,
  defaultValue = min,
  onChange,
  format,
  locale = 'en',
  className,
  style,
  ...props
}: SliderProps) {
  const field = use(FieldContext)
  const ownId = useId()
  const id = props.id ?? field?.control.id ?? ownId
  const rootReference = useRef<HTMLDivElement>(null)
  const [resolvedValue, setValue] = useControlled({ value, defaultValue, onChange })
  const numberFormat = new Intl.NumberFormat(locale, format)
  const span = max - min || 1
  const text = numberFormat.format(resolvedValue)

  // The widest number, so that the track keeps its length.
  const longest = [min, max].map((limit) => numberFormat.format(limit).length)
  const size = Math.max(...longest)

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  return (
    <div ref={rootReference} className={joinClassNames(styles.root, className)} style={style}>
      <SliderTrack
        start={0}
        end={(resolvedValue - min) / span}
        step={Number(props.step ?? 1) / span}>
        <RangeInput
          {...field?.control}
          aria-valuetext={text}
          {...props}
          id={id}
          min={min}
          max={max}
          value={resolvedValue}
          onChange={setValue}
        />
      </SliderTrack>
      {/* Not a live region, because the input already says each new number. */}
      <output
        className={styles.output}
        htmlFor={id}
        aria-live="off"
        style={{ minWidth: `${size}ch` }}>
        {text}
      </output>
    </div>
  )
}
