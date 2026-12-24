import { SegmentedControl, Stack } from '@studiolambda/design'

const periods = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'season', label: 'Season' },
]

export function SegmentedControlSize() {
  return (
    <Stack>
      <SegmentedControl size="small" aria-label="Small" options={periods} />
      <SegmentedControl size="medium" aria-label="Medium" options={periods} />
      <SegmentedControl size="large" aria-label="Large" options={periods} />
    </Stack>
  )
}
