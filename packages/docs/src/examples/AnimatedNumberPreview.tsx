'use client'

import { useState } from 'react'
import { AnimatedNumber, Button, Heading, Stack } from '@studiolambda/design'

export function AnimatedNumberPreview() {
  const [visitors, setVisitors] = useState(1240)

  return (
    <Stack align="center">
      <Heading level={3} size="title">
        <AnimatedNumber value={visitors} />
      </Heading>
      <Stack direction="row" gap="small" justify="center">
        <Button onClick={() => setVisitors(visitors - 7)}>Remove 7</Button>
        <Button onClick={() => setVisitors(visitors + 85)}>Add 85</Button>
      </Stack>
    </Stack>
  )
}
