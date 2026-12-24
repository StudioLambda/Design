import { Chart } from '@studiolambda/design'

export function ChartPreview() {
  return (
    <Chart
      label="Walkers this week"
      labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
      series={[{ name: 'Walkers', values: [42, 38, 51, 47, 76, 94, 81] }]}
    />
  )
}
