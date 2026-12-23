import { Item, Timeline } from '@studiolambda/design'

export function TimelineHorizontal() {
  return (
    <Timeline orientation="horizontal" aria-label="Releases">
      <Item
        as="li"
        title="First sketch"
        description="Colors, type and space."
        actions={<time dateTime="2026-02">February</time>}
      />
      <Item
        as="li"
        title="Buttons and forms"
        description="Everything that can be pressed or filled in, with its errors and its waits."
        actions={<time dateTime="2026-05">May</time>}
      />
      <Item as="li" title="Data" actions={<time dateTime="2026-08">August</time>} />
      <Item
        as="li"
        title="People"
        description="Avatars and lists."
        actions={<time dateTime="2026-12">December</time>}
      />
    </Timeline>
  )
}
