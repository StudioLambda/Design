import { Chart } from '@studiolambda/design'

const heights = [1240, 1390, 1610, 1880, 2140, 2310, 2470, 2280, 2050, 1960, 2110, 1870]

export function ChartRange() {
  return (
    <Chart
      size="small"
      min={1000}
      label="Height along the way"
      labels={heights.map((_, index) => `${index} km`)}
      series={[{ name: 'above the sea', values: heights }]}
      format={{ style: 'unit', unit: 'meter' }}
    />
  )
}
