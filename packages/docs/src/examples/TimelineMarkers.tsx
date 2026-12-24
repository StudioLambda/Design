import { Check } from 'lucide-react'
import { Avatar, Item, Timeline } from '@studiolambda/design'

export function TimelineMarkers() {
  return (
    <Timeline>
      <Item
        as="li"
        media={<Avatar size="small" name="Ana Puig" src="/portrait.svg" aria-hidden />}
        title="Ana Puig opened the request"
        actions={<time dateTime="2026-12-23T09:10">09:10</time>}
      />
      <Item
        as="li"
        media={<Avatar size="small" name="Marc Vila" aria-hidden />}
        title="Marc Vila left a comment"
        description="Looks right to me. Could the title be shorter?"
        actions={<time dateTime="2026-12-23T10:42">10:42</time>}
      />
      <Item
        as="li"
        media={<Check size={16} />}
        title="Approved"
        actions={<time dateTime="2026-12-23T11:05">11:05</time>}
      />
    </Timeline>
  )
}
