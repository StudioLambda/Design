import { Chart } from '@studiolambda/design'

export function ChartBars() {
  return (
    <Chart
      variant="bars"
      label="Rain by month, in millimetres"
      labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
      series={[{ name: 'mm of rain', values: [44, 36, 48, 71, 95, 88, 62, 91, 84, 77, 58, 46] }]}
    />
  )
}
