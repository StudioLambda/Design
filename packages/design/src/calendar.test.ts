import { describe, it, vi } from 'vitest'
import {
  addDays,
  addMonths,
  clampDate,
  getFirstDayOfWeek,
  getMonthWeeks,
  getToday,
  getWeekStart,
} from 'design:calendar'

describe('calendar', function () {
  it('knows leap years', function ({ expect }) {
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01')
    expect(addDays('2100-02-28', 1)).toBe('2100-03-01')
    expect(addMonths('2028-02-29', 12)).toBe('2029-02-28')
  })

  it('stays in the month it was asked for when that month is short', function ({ expect }) {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28')
    expect(addMonths('2026-03-31', -1)).toBe('2026-02-28')
    expect(addMonths('2026-12-31', 1)).toBe('2027-01-31')
    expect(addMonths('2026-01-15', -1)).toBe('2025-12-15')
  })

  it('keeps early years as they are', function ({ expect }) {
    expect(addDays('0026-12-31', 1)).toBe('0027-01-01')
    expect(addMonths('0026-01-31', 1)).toBe('0026-02-28')
  })

  // Each zone changes its clock on the middle day. In São Paulo that midnight did not exist.
  it.for([
    ['Europe/Madrid', '2026-03-28', '2026-03-29', '2026-03-30'],
    ['Europe/Madrid', '2026-10-24', '2026-10-25', '2026-10-26'],
    ['America/Sao_Paulo', '2018-11-03', '2018-11-04', '2018-11-05'],
  ] as const)(
    'passes the change of the clock in %s after %s',
    function ([zone, before, change, after], { expect, onTestFinished }) {
      vi.stubEnv('TZ', zone)

      onTestFinished(function () {
        vi.unstubAllEnvs()
      })

      // Proves that the zone is in effect.
      expect(new Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(zone)
      expect(addDays(before, 1)).toBe(change)
      expect(addDays(change, 1)).toBe(after)
      expect(addDays(after, -2)).toBe(before)
    }
  )

  it('reads today from the clock of the visitor', function ({ expect, onTestFinished }) {
    const newYear = new Date('2026-12-31T23:30:00Z')

    onTestFinished(function () {
      vi.unstubAllEnvs()
    })

    vi.stubEnv('TZ', 'Europe/Madrid')
    expect(getToday(newYear)).toBe('2027-01-01')

    vi.stubEnv('TZ', 'America/New_York')
    expect(getToday(newYear)).toBe('2026-12-31')
  })

  it('lays out a month from the first day of the week', function ({ expect }) {
    const fromMonday = getMonthWeeks('2026-12-23', 1)
    const fromSunday = getMonthWeeks('2026-12-23', 7)

    expect(fromMonday[0]?.slice(0, 2)).toEqual([undefined, '2026-12-01'])
    expect(fromSunday[0]?.slice(1, 3)).toEqual([undefined, '2026-12-01'])
    expect(fromMonday.at(-1)?.filter(Boolean).at(-1)).toBe('2026-12-31')
    expect(getMonthWeeks('2027-02-10', 1)).toHaveLength(4)
    expect(getMonthWeeks('2026-08-10', 1)).toHaveLength(6)
    expect(getMonthWeeks('9999-12-31', 1).at(-1)?.filter(Boolean).at(-1)).toBe('9999-12-31')
  })

  it('finds the start of the week across a year', function ({ expect }) {
    expect(getWeekStart('2027-01-01', 1)).toBe('2026-12-28')
    expect(getWeekStart('2026-12-27', 7)).toBe('2026-12-27')
    expect(getWeekStart('2026-12-27', 1)).toBe('2026-12-21')
  })

  it('brings a date within its limits', function ({ expect }) {
    expect(clampDate('2026-01-01', '2026-06-01', '2026-07-01')).toBe('2026-06-01')
    expect(clampDate('2026-08-01', '2026-06-01', '2026-07-01')).toBe('2026-07-01')
    expect(clampDate('2026-06-15', '2026-06-01', '2026-07-01')).toBe('2026-06-15')
  })

  it('takes the first day of the week from the locale', function ({ expect }) {
    expect(getFirstDayOfWeek('en-US')).toBe(7)
    expect(getFirstDayOfWeek('ca-ES')).toBe(1)
  })
})
