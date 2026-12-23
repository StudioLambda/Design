'use client'

import { useState } from 'react'
import { SegmentedControl, Stack, Text } from '@studiolambda/design'

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

export function SegmentedControlControlled() {
  const [plan, setPlan] = useState('monthly')

  return (
    <Stack align="center">
      <SegmentedControl aria-label="Billing" options={plans} value={plan} onChange={setPlan} />
      <Text>{plan === 'monthly' ? '10 € each month' : '100 € each year'}</Text>
    </Stack>
  )
}
