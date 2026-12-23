'use client'

import { Suspense, use, type ComponentProps, type ReactNode } from 'react'
import { browser } from 'react-dom'
import { joinClassNames } from 'design:joinClassNames'
import styles from './LocalTime.module.css'

/**
 * Props for the LocalTime component, extending the native `time`
 * attributes, including `ref`. It writes `dateTime` and its text itself.
 *
 * @example
 * const props: LocalTimeProps = { value: '2026-12-23T18:30:00Z' }
 * const view = <LocalTime {...props} />
 */
export interface LocalTimeProps extends Omit<ComponentProps<'time'>, 'dateTime' | 'children'> {
  /**
   * The moment to show: a Date, the milliseconds since 1970, or a string
   * that Date can read. Give a string its offset, such as `Z`, because
   * without one the server and the browser read different moments. An
   * invalid date throws a RangeError.
   *
   * @example
   * const view = <LocalTime value={post.publishedAt} />
   */
  readonly value: Date | number | string

  /**
   * Language and region to write the date in, such as `en-GB`. Defaults
   * to that of the visitor, which only the browser knows.
   *
   * @example
   * const view = <LocalTime value={0} locale="en-GB" />
   */
  readonly locale?: string

  /**
   * IANA name of the time zone, such as `Europe/Madrid`. Defaults to
   * that of the visitor, which only the browser knows.
   *
   * @example
   * const view = <LocalTime value={0} timeZone="Europe/Madrid" />
   */
  readonly timeZone?: string

  /**
   * Which parts of the date to show, as `Intl.DateTimeFormat` takes them.
   * Defaults to a medium date and a short time.
   *
   * @example
   * const view = <LocalTime value={0} format={{ dateStyle: 'long' }} />
   */
  readonly format?: Omit<Intl.DateTimeFormatOptions, 'timeZone'>

  /**
   * What the server sends when it cannot know the text. Defaults to
   * empty space about as wide as the date.
   *
   * @example
   * const view = <LocalTime value={0} fallback="--:--" />
   */
  readonly fallback?: ReactNode
}

/**
 * Renders the date, and leaves the fallback in the server HTML when the
 * locale or the time zone is missing.
 */
function LocalTimeText({
  value,
  locale,
  timeZone,
  format,
  className,
  ...props
}: Omit<LocalTimeProps, 'fallback'>) {
  const isLate = locale === undefined || timeZone === undefined

  if (isLate) {
    use(browser('LocalTime needs the locale and the time zone of the visitor.'))
  }

  const date = new Date(value)
  const formatter = new Intl.DateTimeFormat(locale, { ...format, timeZone })

  // Two versions of Intl can space the same date differently. The text of
  // the server is right too, so it stays.
  return (
    <time
      lang={formatter.resolvedOptions().locale}
      {...props}
      className={isLate ? joinClassNames(styles.late, className) : className}
      dateTime={date.toISOString()}
      suppressHydrationWarning>
      {formatter.format(date)}
    </time>
  )
}

/**
 * Renders a date in the time zone and language of the visitor. The
 * server does not know them, so its HTML holds a fallback, and the date
 * appears once the browser takes over.
 *
 * Give it both `locale` and `timeZone` when you know them, such as from
 * the settings of an account. The server then sends the finished text.
 *
 * @param props - Native `time` attributes, the moment and how to show it.
 *
 * @example
 * const view = <LocalTime value="2026-12-23T18:30:00Z" />
 */
export function LocalTime({
  value,
  locale,
  timeZone,
  format = { dateStyle: 'medium', timeStyle: 'short' },
  fallback,
  ...props
}: LocalTimeProps) {
  // Wrong by up to a day, so it is never seen. It only holds the space.
  const placeholder = new Intl.DateTimeFormat(locale ?? 'en', {
    ...format,
    timeZone: timeZone ?? 'UTC',
  })

  return (
    <Suspense
      fallback={
        fallback ?? (
          <span className={styles.placeholder}>{placeholder.format(new Date(value))}</span>
        )
      }>
      <LocalTimeText {...props} value={value} locale={locale} timeZone={timeZone} format={format} />
    </Suspense>
  )
}
