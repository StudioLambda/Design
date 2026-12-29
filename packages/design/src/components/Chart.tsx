import { type ComponentProps, type CSSProperties } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toTicks } from 'design:ticks'
import styles from './Chart.module.css'

/**
 * The most labels below a chart. With more, it shows one of every few.
 */
const maximumLabels = 12

/**
 * One row of numbers in a Chart.
 *
 * @example
 * const series: ChartSeries = { name: 'This week', values: [12, 18, 9] }
 */
export interface ChartSeries {
  /**
   * What the numbers are.
   *
   * @example
   * const series: ChartSeries = { name: 'Orders', values: [12, 18, 9] }
   */
  readonly name: string

  /**
   * One number for each of the `labels`, in the same order. Bars take zero
   * or more.
   *
   * @example
   * const series: ChartSeries = { name: 'Orders', values: [12, 18, 9] }
   */
  readonly values: readonly number[]
}

/**
 * Props for the Chart component, extending the native `figure`
 * attributes, including `ref`. It draws its own content, so `children`
 * are not taken.
 *
 * @example
 * const props: ChartProps = {
 *   label: 'Orders this week',
 *   labels: ['Mon', 'Tue', 'Wed'],
 *   series: [{ name: 'Orders', values: [12, 18, 9] }],
 * }
 * const view = <Chart {...props} />
 */
export interface ChartProps extends Omit<ComponentProps<'figure'>, 'children'> {
  /**
   * What the chart shows, for screen readers. It is not shown, so put a
   * heading above the chart as well.
   *
   * @example
   * const view = <Chart label="Orders this week" labels={days} series={[orders]} />
   */
  readonly label: string

  /**
   * What each number belongs to, such as the days, from the first. When
   * there are many, only some are written below the chart.
   *
   * @example
   * const view = <Chart label="Orders" labels={['Mon', 'Tue']} series={[orders]} />
   */
  readonly labels: readonly string[]

  /**
   * The numbers, and optionally others to compare them with, which are
   * drawn quieter. With one ink there is no telling more than two apart, so
   * use a chart for each, or a Table.
   *
   * @example
   * const view = <Chart label="Orders" labels={days} series={[thisWeek, lastWeek]} />
   */
  readonly series: readonly [ChartSeries, ChartSeries?]

  /**
   * Use `line` for something that goes on, such as a height or a price, and
   * `bars` for amounts to count one by one. Defaults to `line`.
   *
   * @example
   * const view = <Chart variant="bars" label="Orders" labels={days} series={[orders]} />
   */
  readonly variant?: 'line' | 'bars'

  /**
   * Where the axis of a `line` starts, for numbers that are far from zero,
   * such as heights. Bars always start at zero, because their length is what
   * counts. Defaults to 0.
   *
   * @example
   * const view = <Chart min={1000} label="Height" labels={places} series={[heights]} />
   */
  readonly min?: number

  /**
   * How tall the drawing is: 8rem, 14rem or 20rem. Defaults to `medium`.
   *
   * @example
   * const view = <Chart size="small" label="Orders" labels={days} series={[orders]} />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * How to write the numbers, as `Intl.NumberFormat` takes it. Defaults to
   * a plain number.
   *
   * @example
   * const format = { style: 'currency', currency: 'EUR' } as const
   * const view = <Chart format={format} label="Sales" labels={days} series={[sales]} />
   */
  readonly format?: Intl.NumberFormatOptions

  /**
   * Language of the numbers. The server cannot know the one of the visitor,
   * so it defaults to `en`.
   *
   * @example
   * const view = <Chart locale="ca" label="Vendes" labels={days} series={[sales]} />
   */
  readonly locale?: string
}

/**
 * Renders numbers as a line or as bars. It has no state: the server draws
 * it, and CSS shows the numbers of the place under the pointer. Screen
 * readers get a table with every number in place of the drawing.
 *
 * @param props - Native `figure` attributes, the labels and the numbers.
 *
 * @example
 * const view = (
 *   <Chart
 *     label="Orders this week"
 *     labels={['Mon', 'Tue', 'Wed']}
 *     series={[{ name: 'Orders', values: [12, 18, 9] }]}
 *   />
 * )
 */
export function Chart({
  label,
  labels,
  series,
  variant = 'line',
  min = 0,
  size = 'medium',
  format,
  locale = 'en',
  className,
  ...props
}: ChartProps) {
  const { format: toText } = new Intl.NumberFormat(locale, format)
  const shown = series.filter((item) => item !== undefined)
  const values = shown.flatMap((item) => item.values)
  const start = variant === 'bars' ? 0 : Math.min(min, ...values)
  const ticks = toTicks(start, Math.max(start, ...values))
  const [low = 0] = ticks
  const high = ticks.at(-1) ?? 1
  const every = Math.ceil(labels.length / maximumLabels)

  /**
   * Turns a number into its height in the drawing, from 0 to 1.
   */
  function toShare(value: number) {
    return (value - low) / (high - low)
  }

  return (
    <figure
      className={joinClassNames(styles.root, className)}
      data-variant={variant}
      data-size={size}
      {...props}>
      <div className={styles.drawing} aria-hidden="true">
        {shown.length > 1 && (
          <div className={styles.legend}>
            {shown.map(({ name }) => (
              <span key={name} className={styles.name}>
                <span className={styles.key} />
                {name}
              </span>
            ))}
          </div>
        )}
        <div className={styles.axis}>
          {ticks.toReversed().map((tick) => (
            <span key={tick} className={styles.tick}>
              {toText(tick)}
            </span>
          ))}
        </div>
        <div className={styles.plot}>
          <div className={styles.grid}>
            {ticks.map((tick) => (
              <span key={tick} />
            ))}
          </div>
          {variant === 'line' && (
            <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
              {shown.toReversed().map((item) => (
                <Line
                  key={item.name}
                  shares={item.values.map(toShare)}
                  isMain={item === shown[0]}
                />
              ))}
            </svg>
          )}
          <div className={styles.places}>
            {labels.map((place, index) => (
              <div
                key={index}
                className={styles.place}
                data-side={index < labels.length / 2 ? 'start' : 'end'}>
                {shown.map(({ name, values }) => (
                  <span
                    key={name}
                    className={styles.mark}
                    style={{ '--_share': toShare(values[index] ?? low) } as CSSProperties}
                  />
                ))}
                <div className={styles.tip}>
                  {place}
                  {shown.map(({ name, values }) => (
                    <span key={name} className={styles.value}>
                      <strong>{toText(values[index] ?? 0)}</strong> {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.labels} style={{ '--_every': every } as CSSProperties}>
          {labels.map((place, index) => (
            <span
              key={index}
              className={styles.label}
              // One of every two of those, for a narrow chart.
              data-extra={(index / every) % 2 === 1 || undefined}>
              {index % every === 0 && <span>{place}</span>}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.table}>
        <table>
          <caption>{label}</caption>
          <thead>
            <tr>
              <td />
              {shown.map(({ name }) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((place, index) => (
              <tr key={index}>
                <th scope="row">{place}</th>
                {shown.map(({ name, values }) => (
                  <td key={name}>{toText(values[index] ?? 0)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

/**
 * Props for the Line component.
 */
interface LineProps {
  /**
   * The height of each point, from 0 to 1.
   */
  readonly shares: readonly number[]

  /**
   * Whether it is what the chart is about, and not what it is compared with.
   */
  readonly isMain: boolean
}

/**
 * Renders a line through the middle of each place, on a grid of 100 by 100
 * that stretches to the drawing.
 */
function Line({ shares, isMain }: LineProps) {
  const points = shares.map(
    (share, index) =>
      `${(((index + 0.5) / shares.length) * 100).toFixed(2)} ${(100 - share * 100).toFixed(2)}`
  )

  if (points.length === 0) {
    return null
  }

  const line = `M${points.join('L')}`
  const first = points[0]?.split(' ')[0]
  const last = points.at(-1)?.split(' ')[0]

  return (
    <>
      {isMain && <path className={styles.area} d={`${line}L${last} 100L${first} 100Z`} />}
      <path className={isMain ? styles.main : styles.other} d={line} />
    </>
  )
}
