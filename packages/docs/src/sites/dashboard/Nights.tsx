'use client'

import { useState } from 'react'
import { Chart, Section, SegmentedControl } from '@studiolambda/design'
import { periods } from './data'

export function Nights() {
  const [value, setValue] = useState('week')
  const period = periods.find((period) => period.value === value)

  if (period === undefined) {
    return null
  }

  return (
    <Section
      titleSize="body"
      title="Nights booked"
      actions={
        <SegmentedControl
          size="small"
          aria-label="Period"
          options={periods}
          value={value}
          onChange={setValue}
        />
      }>
      <Chart
        size="large"
        variant={value === 'week' ? 'line' : 'bars'}
        label="Nights booked"
        labels={period.labels}
        series={[
          { name: period.name, values: period.booked },
          { name: period.before, values: period.bookedBefore },
        ]}
      />
    </Section>
  )
}
