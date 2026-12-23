'use client'

import { useId, useRef, type ChangeEvent, type ComponentProps } from 'react'
import { Calendar } from 'design:components/Calendar'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { Input } from 'design:components/Input'
import { Popover } from 'design:components/Popover'
import { useCalendarPopover } from 'design:hooks/useCalendarPopover'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import dateStyles from './DateInput.module.css'
import styles from './DatePicker.module.css'

/**
 * Props for the DatePicker component, extending the native input
 * attributes, including `ref`.
 *
 * @example
 * const props: DatePickerProps = { name: 'day', min: '2026-01-01' }
 * const view = <DatePicker {...props} />
 */
export interface DatePickerProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
> {
  /**
   * The date as `YYYY-MM-DD`, when the caller keeps it. Empty when
   * there is none.
   *
   * @example
   * const view = <DatePicker value={day} onChange={setDay} />
   */
  readonly value?: string

  /**
   * The first date as `YYYY-MM-DD`, when the component keeps it.
   * Resetting the form goes back to it. Defaults to none.
   *
   * @example
   * const view = <DatePicker name="day" defaultValue="2026-12-23" />
   */
  readonly defaultValue?: string

  /**
   * Called with the new date as `YYYY-MM-DD`. The text is empty while
   * the date in the input is not complete.
   *
   * @example
   * const view = <DatePicker onChange={setDay} />
   */
  readonly onChange?: (value: string) => void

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
   * Accessible name of the button and of the calendar it opens.
   * Defaults to `Choose a date`.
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
 * Renders a native date input with a calendar. A press on it opens the
 * calendar, and the date can still be typed meanwhile. The browser
 * gives the input its order of day, month and year, its keys and its
 * validation, and it always submits `YYYY-MM-DD`. The date is text all
 * the way, so no time zone can move it. On a touch screen the input
 * opens the picker of the system, and the button opens the calendar.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` goes
 * on the element around the input.
 *
 * @param props - Native input attributes, the value and its limits.
 *
 * @example
 * const view = <DatePicker name="day" min="2026-12-23" />
 */
export function DatePicker({
  value,
  defaultValue = '',
  onChange,
  // Limits of four digits, so that a typed year is complete after the fourth.
  min = '0001-01-01',
  max = '9999-12-31',
  locale,
  openLabel = 'Choose a date',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  className,
  ...props
}: DatePickerProps) {
  const popoverId = useId()
  const rootReference = useRef<HTMLDivElement>(null)
  const popoverReference = useRef<HTMLDivElement>(null)
  const [resolvedValue, setValue] = useControlled({ value, defaultValue, onChange })

  const calendar = useCalendarPopover(rootReference, popoverReference)

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.currentTarget.value)
  }

  function onChoose(date: string) {
    setValue(date)
    calendar.close()
  }

  return (
    <div
      ref={rootReference}
      className={joinClassNames(styles.root, className)}
      {...calendar.rootHandlers}>
      <Input
        {...props}
        className={joinClassNames(dateStyles.root, styles.input)}
        type="date"
        min={min}
        max={max}
        value={resolvedValue}
        onChange={onInput}
      />
      <IconButton
        className={styles.button}
        label={openLabel}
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
        className={dateStyles.popover}
        role="dialog"
        aria-label={openLabel}
        {...calendar.popoverHandlers}>
        {calendar.openings > 0 && (
          <Calendar
            key={calendar.openings}
            value={resolvedValue}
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
