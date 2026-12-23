'use client'

import { use, useId, useRef, type ComponentProps } from 'react'
import { Calendar } from 'design:components/Calendar'
import { FieldContext } from 'design:components/FieldContext'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { Popover } from 'design:components/Popover'
import { useCalendarPopover } from 'design:hooks/useCalendarPopover'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import controlStyles from './Control.module.css'
import dateStyles from './DateInput.module.css'
import styles from './DateRangePicker.module.css'

/**
 * Props for the DateRangePicker component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: DateRangePickerProps = { name: 'stay', min: '2026-12-23' }
 * const view = <DateRangePicker {...props} />
 */
export interface DateRangePickerProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange' | 'role'
> {
  /**
   * The first and the last date as `YYYY-MM-DD`, when the caller keeps
   * them. Each is empty when there is none.
   *
   * @example
   * const view = <DateRangePicker value={stay} onChange={setStay} />
   */
  readonly value?: readonly [string, string]

  /**
   * The dates at first, when the component keeps them. Resetting the
   * form goes back to them. Defaults to none.
   *
   * @example
   * const view = <DateRangePicker defaultValue={['2026-12-23', '2026-12-28']} />
   */
  readonly defaultValue?: readonly [string, string]

  /**
   * Called with both dates each time one changes. The second is empty
   * between the first press in the calendar and the second.
   *
   * @example
   * const view = <DateRangePicker onChange={([start, end]) => search(start, end)} />
   */
  readonly onChange?: (value: readonly [string, string]) => void

  /**
   * Name in the submitted data, which has it twice: the first date and
   * then the last. Defaults to the name of the Field around.
   *
   * @example
   * const view = <DateRangePicker name="stay" />
   */
  readonly name?: string

  /**
   * The earliest date, as `YYYY-MM-DD`. The calendar stops there. An
   * earlier date can still be typed, and makes the input invalid.
   *
   * @example
   * const view = <DateRangePicker min="2026-12-23" />
   */
  readonly min?: string

  /**
   * The latest date, as `YYYY-MM-DD`, with the same rules as `min`.
   *
   * @example
   * const view = <DateRangePicker max="2027-12-31" />
   */
  readonly max?: string

  /**
   * Whether the form needs both dates. Defaults to what the Field says.
   *
   * @example
   * const view = <DateRangePicker name="stay" required />
   */
  readonly required?: boolean

  /**
   * Whether it cannot be used. Defaults to `false`.
   *
   * @example
   * const view = <DateRangePicker disabled />
   */
  readonly disabled?: boolean

  /**
   * Language of the calendar, and what sets its first day of the week.
   * Defaults to the one of the browser, which the inputs always use.
   *
   * @example
   * const view = <DateRangePicker locale="ca" />
   */
  readonly locale?: string

  /**
   * Accessible name of the input for the first date. Defaults to `From`.
   *
   * @example
   * const view = <DateRangePicker startLabel="Des de" endLabel="Fins a" />
   */
  readonly startLabel?: string

  /**
   * Accessible name of the input for the last date. Defaults to `To`.
   *
   * @example
   * const view = <DateRangePicker startLabel="Des de" endLabel="Fins a" />
   */
  readonly endLabel?: string

  /**
   * Accessible name of the button and of the calendar it opens.
   * Defaults to `Choose the dates`.
   *
   * @example
   * const view = <DateRangePicker openLabel="Tria les dates" />
   */
  readonly openLabel?: string

  /**
   * Accessible name of the button that goes back a month. Defaults to
   * `Previous month`.
   *
   * @example
   * const view = <DateRangePicker previousLabel="Mes anterior" />
   */
  readonly previousLabel?: string

  /**
   * Accessible name of the button that goes forward a month. Defaults
   * to `Next month`.
   *
   * @example
   * const view = <DateRangePicker nextLabel="Mes següent" />
   */
  readonly nextLabel?: string
}

/**
 * Renders two native date inputs in one box, with a calendar for both.
 * The first press in the calendar chooses one end of the range and the
 * second the other, in any order. A press after that starts again. The
 * inputs work as those of DatePicker.
 *
 * Name it with a `Field` or `aria-label`.
 *
 * @param props - Native `div` attributes, both dates and their limits.
 *
 * @example
 * const view = <Field label="Stay" name="stay"><DateRangePicker min="2026-12-23" /></Field>
 */
export function DateRangePicker({
  value,
  defaultValue = ['', ''],
  onChange,
  name,
  // Limits of four digits, so that a typed year is complete after the fourth.
  min = '0001-01-01',
  max = '9999-12-31',
  required,
  disabled,
  locale,
  startLabel = 'From',
  endLabel = 'To',
  openLabel = 'Choose the dates',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  className,
  ...props
}: DateRangePickerProps) {
  const field = use(FieldContext)
  const popoverId = useId()
  const rootReference = useRef<HTMLDivElement>(null)
  const popoverReference = useRef<HTMLDivElement>(null)
  const [[start, end], setValue] = useControlled({ value, defaultValue, onChange })
  const calendar = useCalendarPopover(rootReference, popoverReference)

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  function onChoose(date: string) {
    if (start === '' || end !== '') {
      setValue([date, ''])

      return
    }

    setValue(date < start ? [date, start] : [start, date])
    calendar.close()
  }

  const common = {
    'type': 'date',
    'className': joinClassNames(dateStyles.root, styles.input),
    'name': name ?? field?.control.name,
    'required': required ?? field?.control.required,
    'disabled': disabled,
    'max': max,
    'aria-invalid': field?.control['aria-invalid'],
    'aria-describedby': field?.control['aria-describedby'],
  }

  return (
    <div
      role="group"
      aria-labelledby={props['aria-label'] === undefined ? field?.labelId : undefined}
      {...props}
      className={className}>
      <div
        ref={rootReference}
        className={joinClassNames(controlStyles.root, controlStyles.box, styles.root)}
        {...calendar.rootHandlers}>
        <input
          {...common}
          // The label of a Field focuses the first one.
          id={field?.control.id}
          aria-label={startLabel}
          min={min}
          value={start}
          onChange={(event) => setValue([event.currentTarget.value, end])}
        />
        <span className={styles.dash} aria-hidden="true">
          –
        </span>
        <input
          {...common}
          aria-label={endLabel}
          min={start > min ? start : min}
          value={end}
          onChange={(event) => setValue([start, event.currentTarget.value])}
        />
        <IconButton
          className={styles.button}
          label={openLabel}
          aria-haspopup="dialog"
          popoverTarget={popoverId}
          disabled={disabled}
          icon={
            <Icon path="M5 3.5h8a2 2 0 0 1 2 2V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2ZM3 7.5h12M6 2v3M12 2v3" />
          }
        />
        <Popover
          ref={popoverReference}
          id={popoverId}
          // An automatic one would close with each press on an input.
          popover="manual"
          className={dateStyles.popover}
          role="dialog"
          aria-label={openLabel}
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
    </div>
  )
}
