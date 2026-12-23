'use client'

import { useState } from 'react'
import { Button, Indicator, Stack } from '@studiolambda/design'

export function IndicatorCount() {
  const [count, setCount] = useState(8)

  return (
    <Stack align="center" gap="large">
      <Indicator count={count} label={`${count} unread messages`}>
        <Button variant="solid">Inbox</Button>
      </Indicator>
      <Stack direction="row" gap="small" justify="center">
        <Button onClick={() => setCount(count + 1)}>Add one</Button>
        <Button onClick={() => setCount(count + 45)}>Add 45</Button>
        <Button onClick={() => setCount(Math.max(count - 1, 0))}>Remove one</Button>
        <Button onClick={() => setCount(0)}>Clear</Button>
      </Stack>
    </Stack>
  )
}
