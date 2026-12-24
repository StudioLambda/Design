'use client'

import { Button, Item, Stack } from '@studiolambda/design'
import { type Repair } from './data'

interface RepairListProps {
  readonly repairs: readonly Repair[]
  readonly finish: (id: string) => Promise<void>
  readonly hasHut?: boolean
}

export function RepairList({ repairs, finish, hasHut = false }: RepairListProps) {
  if (repairs.length === 0) {
    return (
      <Item flush title="Nothing to repair" description="What the crew reports shows up here." />
    )
  }

  return (
    <Stack as="ul" gap="large">
      {repairs.map(({ id, title, hut, since }) => (
        <Item
          key={id}
          as="li"
          flush
          title={title}
          description={hasHut ? `${hut}, since ${since}` : `Since ${since}`}
          actions={
            <Button size="small" action={() => finish(id)} aria-label={`Done: ${title}`}>
              Done
            </Button>
          }
        />
      ))}
    </Stack>
  )
}
