'use client'

import { use, useId, useRef, type ComponentProps } from 'react'
import { Button } from 'design:components/Button'
import { Calendar } from 'design:components/Calendar'
import { FieldContext } from 'design:components/FieldContext'
import { Icon } from 'design:components/Icon'
import { Popover } from 'design:components/Popover'
import { useCalendarPopover } from 'design:hooks/useCalendarPopover'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import controlStyles from './Control.module.css'
import styles from './DatePicker.module.css'

/**
 * What a DatePicker holds: a date as `YYYY-MM-DD`, or the first and the
 * last date of a range. A date that is not chosen is an empty text.
 *
 * @example
 * const stay: DatePickerValue = ['2026-12-23', '2026-12-28']
 */
export type DatePickerValue = string | readonly [string, string]

/**
 * Props for the DatePicker component, extending the native input
 * attributes, including `ref`. `Value` follows from the value: a text, or
 * a pair for a range. With a range the attributes go on both inputs, and
 * the `id` and the `ref` on the first.
 *
 * @example
 * const props: DatePickerProps = { name: 'day', min: '2026-01-01' }
 * const view = <DatePicker {...props} />
 */
export interface DatePickerProps<Value extends DatePickerValue = string> extends Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <DatePicker size="small" aria-label="Arrival" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The date as `YYYY-MM-DD` or the pair, when the caller keeps it. Empty
   * when there is none.
   *
   * @example
   * const view = <DatePicker value={day} onChange={setDay} />
   */
  readonly value?: Value

  /**
   * The first date as `YYYY-MM-DD`, when the component keeps it. A pair
   * makes it a range, which can be empty. Resetting the form goes back to
   * it. Defaults to none.
   *
   * @example
   * const view = <DatePicker name="day" defaultValue="2026-12-23" />
   *
   * @example
   * const view = <DatePicker name="stay" defaultValue={['', '']} />
   */
  readonly defaultValue?: Value

  /**
   * Called with the new date as `YYYY-MM-DD`, or with both. A date is
   * empty while it is not complete in the input, and the second of a pair
   * between the first press in the calendar and the second.
   *
   * @example
   * const view = <DatePicker onChange={setDay} />
   */
  readonly onChange?: (value: Value extends string ? string : readonly [string, string]) => void

  /**
   * The earliest date, as `YYYY-MM-DD`. The calendar stops there. An
   * earlier date can still be typed, and makes the input invalid.
   *
   * @example
   * const view = <DatePicker name="day" min="2026-12-23" />
   */
  readonly min?: string

  /**
   * The latest date, as `YYYY-MM-DD`, with the same rules as `min`.
   *
   * @example
   * const view = <DatePicker name="day" max="2027-12-31" />
   */
  readonly max?: string

  /**
   * Language of the calendar, and what sets its first day of the week.
   * Defaults to the one of the browser, which the input always uses.
   *
   * @example
   * const view = <DatePicker name="day" locale="ca" />
   */
  readonly locale?: string

  /**
   * Accessible name of the input for the first date of a range. Defaults
   * to `From`.
   *
   * @example
   * const view = <DatePicker defaultValue={['', '']} startLabel="Des de" endLabel="Fins a" />
   */
  readonly startLabel?: string

  /**
   * Accessible name of the input for the last date of a range. Defaults
   * to `To`.
   *
   * @example
   * const view = <DatePicker defaultValue={['', '']} startLabel="Des de" endLabel="Fins a" />
   */
  readonly endLabel?: string

  /**
   * Accessible name of the button and of the calendar it opens. Defaults
   * to `Choose a date`, and to `Choose the dates` for a range.
   *
   * @example
   * const view = <DatePicker name="day" openLabel="Tria una data" />
   */
  readonly openLabel?: string

  /**
   * Accessible name of the button that goes back a month. Defaults to
   * `Previous month`.
   *
   * @example
   * const view = <DatePicker name="day" previousLabel="Mes anterior" />
   */
  readonly previousLabel?: string

  /**
   * Accessible name of the button that goes forward a month. Defaults
   * to `Next month`.
   *
   * @example
   * const view = <DatePicker name="day" nextLabel="Mes següent" />
   */
  readonly nextLabel?: string
}

/**
 * Renders a native date input with a calendar, or two in one box for a
 * range. A press on it opens the calendar, and the date can still be
 * typed meanwhile. The browser gives the input its order of day, month
 * and year, its keys and its validation, and it always submits
 * `YYYY-MM-DD`. The date is text all the way, so no time zone can move
 * it. On a touch screen the input opens the picker of the system, and the
 * button opens the calendar.
 *
 * In a range, the first press in the calendar chooses one end and the
 * second the other, in any order. A press after that starts again. A form
 * gets both dates under `name`, to read with `formData.getAll`.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the inputs.
 *
 * @param props - Native input attributes, the date or the pair, and the limits.
 *
 * @example
 * const view = <DatePicker name="day" min="2026-12-23" />
 *
 * @example
 * const view = <Field label="Stay" name="stay"><DatePicker defaultValue={['', '']} /></Field>
 */
export function DatePicker<Value extends DatePickerValue = string>({
  size = 'medium',
  value,
  defaultValue,
  onChange,
  // Limits of four digits, so that a typed year is complete after the fourth.
  min = '0001-01-01',
  max = '9999-12-31',
  locale,
  startLabel = 'From',
  endLabel = 'To',
  openLabel,
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  className,
  style,
  id,
  ref,
  'aria-label': ariaLabel,
  ...props
}: DatePickerProps<Value>) {
  const field = use(FieldContext)
  const popoverId = useId()
  const rootReference = useRef<HTMLDivElement>(null)
  const popoverReference = useRef<HTMLDivElement>(null)
  const firstValue: DatePickerValue = defaultValue ?? ''
  const [resolvedValue, setValue] = useControlled<DatePickerValue>({
    value,
    defaultValue: firstValue,
    // An input gives back the kind of value that it got.
    onChange: onChange as ((value: DatePickerValue) => void) | undefined,
  })
  const isRange = typeof resolvedValue !== 'string'
  const [start, end] = isRange ? resolvedValue : [resolvedValue, undefined]
  const resolvedOpenLabel = openLabel ?? (isRange ? 'Choose the dates' : 'Choose a date')
  const calendar = useCalendarPopover(rootReference, popoverReference)

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(firstValue)
    }
  })

  function onChoose(date: string) {
    // The first press of a range, which waits for the second.
    if (end !== undefined && (start === '' || end !== '')) {
      setValue([date, ''])

      return
    }

    if (end === undefined) {
      setValue(date)
    } else {
      setValue(date < start ? [date, start] : [start, date])
    }

    calendar.close()
  }

  const common = { ...field?.control, ...props, type: 'date', className: styles.input, max }

  return (
    <div
      ref={rootReference}
      data-size={size}
      className={joinClassNames(controlStyles.root, controlStyles.box, styles.root, className)}
      style={style}
      role={isRange ? 'group' : undefined}
      aria-label={isRange ? ariaLabel : undefined}
      aria-labelledby={isRange && ariaLabel === undefined ? field?.labelId : undefined}
      {...calendar.rootHandlers}>
      <input
        {...common}
        ref={ref}
        // The label of a Field focuses the first one.
        id={id ?? field?.control.id}
        aria-label={isRange ? startLabel : ariaLabel}
        min={min}
        value={start}
        onChange={function (event) {
          const next = event.currentTarget.value

          setValue(end === undefined ? next : [next, end])
        }}
      />
      {end !== undefined && (
        <>
          <span className={styles.dash} aria-hidden="true">
            –
          </span>
          <input
            {...common}
            id={undefined}
            aria-label={endLabel}
            min={start > min ? start : min}
            value={end}
            onChange={(event) => setValue([start, event.currentTarget.value])}
          />
        </>
      )}
      <Button
        className={styles.button}
        size={size}
        label={resolvedOpenLabel}
        aria-haspopup="dialog"
        popoverTarget={popoverId}
        disabled={props.disabled || props.readOnly}
        icon={
          <Icon path="M5 3.5h8a2 2 0 0 1 2 2V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2ZM3 7.5h12M6 2v3M12 2v3" />
        }
      />
      <Popover
        ref={popoverReference}
        id={popoverId}
        // An automatic one would close with each press on the input.
        popover="manual"
        className={styles.popover}
        role="dialog"
        aria-label={resolvedOpenLabel}
        {...calendar.popoverHandlers}>
        {calendar.openings > 0 && (
          <Calendar
            key={calendar.openings}
            value={start}
            end={end}
            min={min}
            max={max}
            locale={locale}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            onChoose={onChoose}
          />
        )}
      </Popover>
    </div>
  )
}
