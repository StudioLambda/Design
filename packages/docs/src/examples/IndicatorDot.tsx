'use client'

import { useState } from 'react'
import { Button, Indicator, Stack } from '@studiolambda/design'

export function IndicatorDot() {
  const [hasUpdate, setHasUpdate] = useState(true)

  return (
    <Stack align="center" gap="large">
      <Indicator count={hasUpdate} label="Update available">
        <Button>Settings</Button>
      </Indicator>
      <Button variant="bare" onClick={() => setHasUpdate(!hasUpdate)}>
        {hasUpdate ? 'Install the update' : 'Look for updates'}
      </Button>
    </Stack>
  )
}
