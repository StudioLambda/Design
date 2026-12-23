'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { useMonthMotion } from 'design:components/useMonthMotion'
import {
  addDays,
  addMonths,
  clampDate,
  getFirstDayOfWeek,
  getMonthWeeks,
  getToday,
  getWeekStart,
  toUtcDate,
} from 'design:calendar'
import styles from './Calendar.module.css'

/**
 * Props for the Calendar component.
 */
export interface CalendarProps {
  /**
   * The chosen date as `YYYY-MM-DD`, or an empty text.
   */
  readonly value: string

  /**
   * The last date of a range that starts at `value`, or an empty text
   * until it is chosen. Without it, the calendar chooses one date.
   */
  readonly end?: string

  /**
   * The earliest date that can be chosen.
   */
  readonly min: string

  /**
   * The latest date that can be chosen.
   */
  readonly max: string

  /**
   * Language of the names, and the first day of the week. Defaults to
   * the one of the browser.
   */
  readonly locale: string | undefined

  /**
   * Accessible name of the button that goes back a month.
   */
  readonly previousLabel: string

  /**
   * Accessible name of the button that goes forward a month.
   */
  readonly nextLabel: string

  /**
   * Called with the date that was pressed, or chosen with Enter or Space.
   */
  readonly onChoose: (date: string) => void
}

/**
 * Renders one month as a grid of days. It is internal to DatePicker
 * and DateRangePicker, which mount it when it opens. It reads the clock and the locale of
 * the visitor, so it must never render on the server.
 *
 * One day takes focus. The arrows move by day and week, Home and End to
 * the ends of the week, Page Up and Page Down by month, and with Shift
 * by year. `moveFocus` cannot do this, because the next day may be in a
 * month that is not on the page yet.
 *
 * @param props - The value, its limits and the names of the buttons.
 */
export function Calendar({
  value,
  end,
  min,
  max,
  locale,
  previousLabel,
  nextLabel,
  onChoose,
}: CalendarProps) {
  const titleId = useId()
  const gridReference = useRef<HTMLTableElement>(null)
  const [today] = useState(() => getToday())
  const [activeDate, setActiveDate] = useState(() => clampDate(value || today, min, max))

  const [hoveredDate, setHoveredDate] = useState<string>()
  const [shown, setShown] = useState({ value, end })

  // Follows a date that is typed while the calendar is open.
  if (shown.value !== value || shown.end !== end) {
    const typed = shown.value === value ? end : value

    setShown({ value, end })

    // A year that is still being typed is a year of the first centuries.
    if (typed && typed >= '1000') {
      setActiveDate(clampDate(typed, min, max))
    }
  }

  // Until the end is chosen, the range goes as far as the pointer or the focus.
  const reach = end === '' && value !== '' ? (hoveredDate ?? activeDate) : end
  const [rangeStart, rangeEnd] = value && reach ? [value, reach].toSorted() : []

  /**
   * Says which part of the range a date is, for the stylesheet.
   */
  function getRangePart(date: string) {
    if (!rangeStart || !rangeEnd || date < rangeStart || date > rangeEnd) {
      return undefined
    }

    if (rangeStart === rangeEnd) {
      return 'only'
    }

    return date === rangeStart ? 'start' : date === rangeEnd ? 'end' : 'middle'
  }

  useMonthMotion(gridReference, activeDate.slice(0, 7))

  const firstDay = getFirstDayOfWeek(locale)
  const weeks = getMonthWeeks(activeDate, firstDay)
  const weekStart = getWeekStart(activeDate, firstDay)
  const weekDays = Array.from({ length: 7 }, (_, index) => toUtcDate(addDays(weekStart, index)))

  // The grid is Gregorian, also in a locale that prefers another calendar.
  const common = { calendar: 'gregory', timeZone: 'UTC' } as const
  const monthFormat = new Intl.DateTimeFormat(locale, { ...common, month: 'long', year: 'numeric' })
  const dateFormat = new Intl.DateTimeFormat(locale, { ...common, dateStyle: 'full' })
  const longWeekdayFormat = new Intl.DateTimeFormat(locale, { ...common, weekday: 'long' })
  const shortWeekdayFormat = new Intl.DateTimeFormat(locale, { ...common, weekday: 'short' })
  const numberFormat = new Intl.NumberFormat(locale)

  function moveMonth(amount: number) {
    setActiveDate(clampDate(addMonths(activeDate, amount), min, max))
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onChoose(activeDate)

      return
    }

    const isReversed = getComputedStyle(event.currentTarget).direction === 'rtl'
    const months = event.shiftKey ? 12 : 1

    const next = {
      ArrowLeft: addDays(activeDate, isReversed ? 1 : -1),
      ArrowRight: addDays(activeDate, isReversed ? -1 : 1),
      ArrowUp: addDays(activeDate, -7),
      ArrowDown: addDays(activeDate, 7),
      Home: weekStart,
      End: addDays(weekStart, 6),
      PageUp: addMonths(activeDate, -months),
      PageDown: addMonths(activeDate, months),
    }[event.key]

    if (next === undefined) {
      return
    }

    event.preventDefault()

    // The day may be in another month, so it has to be on the page before it takes focus.
    flushSync(function () {
      setActiveDate(clampDate(next, min, max))
    })

    gridReference.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <IconButton
          className={styles.arrow}
          label={previousLabel}
          onClick={() => moveMonth(-1)}
          icon={<Icon path="M11 4 6 9l5 5" />}
        />
        <div id={titleId} className={styles.title} aria-live="polite">
          {monthFormat.format(toUtcDate(activeDate))}
        </div>
        <IconButton
          className={styles.arrow}
          label={nextLabel}
          onClick={() => moveMonth(1)}
          icon={<Icon path="m7 4 5 5-5 5" />}
        />
      </div>
      <div className={styles.month}>
        <table
          ref={gridReference}
          className={styles.grid}
          role="grid"
          aria-labelledby={titleId}
          onKeyDown={onKeyDown}
          onPointerLeave={() => setHoveredDate(undefined)}>
          <thead>
            <tr>
              {weekDays.map((day) => (
                <th
                  key={day.getUTCDay()}
                  className={styles.weekday}
                  scope="col"
                  abbr={longWeekdayFormat.format(day)}>
                  {shortWeekdayFormat.format(day)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, weekIndex) => (
              <tr key={weekIndex}>
                {week.map(function (date, dayIndex) {
                  if (date === undefined) {
                    return <td key={dayIndex} />
                  }

                  const isDisabled = date < min || date > max

                  return (
                    <td
                      key={dayIndex}
                      className={styles.day}
                      tabIndex={date === activeDate ? 0 : -1}
                      aria-label={dateFormat.format(toUtcDate(date))}
                      aria-selected={
                        date === value || date === end || getRangePart(date) === 'middle'
                      }
                      data-range={getRangePart(date)}
                      aria-current={date === today ? 'date' : undefined}
                      aria-disabled={isDisabled || undefined}
                      onPointerEnter={isDisabled ? undefined : () => setHoveredDate(date)}
                      onClick={isDisabled ? undefined : () => onChoose(date)}>
                      {numberFormat.format(Number(date.slice(8)))}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
