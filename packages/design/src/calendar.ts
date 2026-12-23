/**
 * Arithmetic for dates without a time, written as `YYYY-MM-DD`. The
 * year has four digits, so comparing two of them as text compares them
 * as dates. Every calculation is in UTC, where each day has 24 hours,
 * so no time zone or change to summer time can move a date.
 */

/**
 * Reads a date as midnight in UTC. Format the result with
 * `timeZone: 'UTC'`, or it can show the day before.
 *
 * @param date - A date as `YYYY-MM-DD`.
 * @returns The moment that day starts in UTC.
 *
 * @example
 * new Intl.DateTimeFormat('en', { timeZone: 'UTC' }).format(toUtcDate('2026-12-23'))
 */
export function toUtcDate(date: string) {
  return new Date(`${date}T00:00:00Z`)
}

/**
 * Writes the UTC day of a moment as `YYYY-MM-DD`. Past the year 9999
 * the year grows longer, and `toUtcDate` still reads it.
 */
function toDateText(date: Date) {
  return date.toISOString().replace(/T.*/, '')
}

/**
 * Moves a date by a number of days.
 *
 * @param date - A date as `YYYY-MM-DD`.
 * @param amount - Days to add. Negative goes back.
 * @returns The new date.
 *
 * @example
 * addDays('2026-12-31', 1) // '2027-01-01'
 */
export function addDays(date: string, amount: number) {
  const result = toUtcDate(date)

  result.setUTCDate(result.getUTCDate() + amount)

  return toDateText(result)
}

/**
 * Moves a date by a number of months and keeps its day. When the month
 * is too short, the last day of that month is used.
 *
 * @param date - A date as `YYYY-MM-DD`.
 * @param amount - Months to add. Negative goes back.
 * @returns The new date.
 *
 * @example
 * addMonths('2026-01-31', 1) // '2026-02-28'
 */
export function addMonths(date: string, amount: number) {
  const result = toUtcDate(date)
  const day = result.getUTCDate()

  // From the first, so that a short month does not overflow into the next.
  result.setUTCDate(1)
  result.setUTCMonth(result.getUTCMonth() + amount + 1)
  result.setUTCDate(0)
  result.setUTCDate(Math.min(day, result.getUTCDate()))

  return toDateText(result)
}

/**
 * Finds the first day of the week that a date is in.
 *
 * @param date - A date as `YYYY-MM-DD`.
 * @param firstDay - The day a week starts on, from 1 for Monday to 7
 *   for Sunday.
 * @returns The date of that day.
 *
 * @example
 * getWeekStart('2026-12-23', 1) // '2026-12-21'
 */
export function getWeekStart(date: string, firstDay: number) {
  return addDays(date, -((toUtcDate(date).getUTCDay() - firstDay + 7) % 7))
}

/**
 * Lays out the month of a date in weeks of seven days. A day that
 * belongs to another month is `undefined`.
 *
 * @param date - Any date of the month, as `YYYY-MM-DD`.
 * @param firstDay - The day a week starts on, from 1 for Monday to 7
 *   for Sunday.
 * @returns From four to six weeks.
 *
 * @example
 * getMonthWeeks('2026-12-23', 1)[0] // [undefined, '2026-12-01', …]
 */
export function getMonthWeeks(date: string, firstDay: number) {
  const month = date.slice(0, 7)
  const weeks: (string | undefined)[][] = []
  let start = getWeekStart(`${month}-01`, firstDay)

  do {
    const days = Array.from({ length: 7 }, (_, index) => addDays(start, index))

    weeks.push(days.map((day) => (day.startsWith(month) ? day : undefined)))
    start = addDays(start, 7)
  } while (start.startsWith(month))

  return weeks
}

/**
 * Brings a date within its limits.
 *
 * @param date - A date as `YYYY-MM-DD`.
 * @param min - The earliest date allowed.
 * @param max - The latest date allowed.
 * @returns The date, or the limit that it passed.
 *
 * @example
 * clampDate('2026-12-31', '2026-01-01', '2026-12-24') // '2026-12-24'
 */
export function clampDate(date: string, min: string, max: string) {
  if (date < min) {
    return min
  }

  return date > max ? max : date
}

/**
 * Reads the day on the clock of the visitor. The server has another
 * clock, so call it only in the browser.
 *
 * @param now - The moment to read. Defaults to the current one.
 * @returns The local date as `YYYY-MM-DD`.
 *
 * @example
 * const today = getToday()
 */
export function getToday(now = new Date()) {
  const year = String(now.getFullYear()).padStart(4, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/**
 * Finds the day that a week starts on in a locale. A browser that does
 * not know gives Monday, as in ISO 8601.
 *
 * @param locale - A language tag. Defaults to the one of the browser.
 * @returns From 1 for Monday to 7 for Sunday.
 *
 * @example
 * getFirstDayOfWeek('en-US') // 7
 */
export function getFirstDayOfWeek(locale?: string) {
  const resolvedLocale = new Intl.Locale(
    locale ?? new Intl.DateTimeFormat().resolvedOptions().locale
  ) as Partial<Pick<Intl.Locale, 'getWeekInfo'>>

  return resolvedLocale.getWeekInfo?.().firstDay ?? 1
}
