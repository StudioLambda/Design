import { Chart } from '@studiolambda/design'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function ChartCompare() {
  return (
    <Chart
      label="Sales this week and last week"
      labels={days}
      series={[
        { name: 'This week', values: [820, 940, 1010, 980, 1420, 1890, 1610] },
        { name: 'Last week', values: [760, 890, 870, 1040, 1190, 1540, 1480] },
      ]}
      format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
    />
  )
}
