'use client'

import { useState } from 'react'
import { SegmentedControl, Stack, Text } from '@studiolambda/design'

const audiences = [
  { value: 'private', label: 'Private' },
  { value: 'team', label: 'Team' },
  { value: 'public', label: 'Public' },
]

function save() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1500)
  })
}

export function SegmentedControlAction() {
  const [audience, setAudience] = useState('private')

  return (
    <Stack align="center">
      <SegmentedControl
        aria-label="Who can see it"
        options={audiences}
        value={audience}
        onChange={setAudience}
        action={save}
      />
      <Text tone="soft">Saved as {audience}</Text>
    </Stack>
  )
}
