import { Item, Timeline } from '@studiolambda/design'

export function TimelinePreview() {
  return (
    <Timeline style={{ width: 320 }}>
      <Item
        as="li"
        title="Order placed"
        description="Paid by card."
        actions={<time dateTime="2026-12-21">21 Dec</time>}
      />
      <Item as="li" title="Sent" actions={<time dateTime="2026-12-22">22 Dec</time>} />
      <Item as="li" title="Delivered" actions={<time dateTime="2026-12-23">23 Dec</time>} />
    </Timeline>
  )
}
