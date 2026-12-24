import { type ChartProps } from '@studiolambda/design'
import { Example } from 'docs:components/Example'
import { PropList } from 'docs:components/PropList'

/**
 * Renders the examples and props of Chart.
 */
export function ChartPage() {
  return (
    <>
      <Example name="ChartCompare" title="Compared with others">
        A second series is dashed, or quieter in bars, and the chart gets a legend. There is one
        ink, so two is the most that can be told apart.
      </Example>
      <Example name="ChartBars" title="Bars">
        For amounts to count one by one. They always start at zero, because their length is what
        people compare.
      </Example>
      <Example name="ChartRange" title="Far from zero">
        A line can start higher, when what matters is how it goes up and down. With many labels,
        only some are written.
      </Example>
      <PropList<ChartProps, 'figure'>
        element="figure"
        items={{
          label: { type: 'string', text: 'What the chart shows, for screen readers.' },
          labels: {
            type: 'readonly string[]',
            text: 'What each number belongs to, such as the days.',
          },
          series: {
            type: 'readonly [ChartSeries, ChartSeries?]',
            text: 'The numbers, and others to compare them with. Each has a name and its values.',
          },
          variant: {
            type: "'line' | 'bars'",
            initial: "'line'",
            text: 'A line for what goes on, and bars for amounts to count.',
          },
          min: {
            type: 'number',
            initial: '0',
            text: 'Where the axis of a line starts. Bars always start at zero.',
          },
          size: {
            type: "'small' | 'medium' | 'large'",
            initial: "'medium'",
            text: 'How tall the drawing is: 8rem, 14rem or 20rem.',
          },
          format: {
            type: 'Intl.NumberFormatOptions',
            text: 'How to write the numbers.',
          },
          locale: { type: 'string', initial: "'en'", text: 'Language of the numbers.' },
        }}
      />
    </>
  )
}
