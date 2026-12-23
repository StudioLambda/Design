'use client'

import { useState } from 'react'
import { Alert, Box, Button, Stack } from '@studiolambda/design'

export function AlertLater() {
  const [hasFailed, setHasFailed] = useState(false)

  async function save() {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setHasFailed(true)
  }

  return (
    <Box size="small">
      <Stack gap="medium">
        {hasFailed && (
          <Alert status="error" role="alert">
            The file was not saved. Try again.
          </Alert>
        )}
        <Button action={save}>Save</Button>
      </Stack>
    </Box>
  )
}
