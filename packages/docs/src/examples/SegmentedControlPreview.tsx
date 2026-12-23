import { SegmentedControl } from '@studiolambda/design'

export function SegmentedControlPreview() {
  return (
    <SegmentedControl
      aria-label="Range"
      defaultValue="week"
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
      ]}
    />
  )
}
