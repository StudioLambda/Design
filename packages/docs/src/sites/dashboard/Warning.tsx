'use client'

import { useState } from 'react'
import { Alert, Button, toast } from '@studiolambda/design'

export function Warning() {
  const [isTold, setIsTold] = useState(false)

  async function tell() {
    // Your own request goes here.
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setIsTold(true)
    toast('Text sent to 36 people', { status: 'success' })
  }

  if (isTold) {
    return null
  }

  return (
    <Alert
      status="warning"
      title="Strong wind on Coll Negre tomorrow"
      actions={<Button action={tell}>Text them</Button>}>
      The 36 people there should not leave before noon.
    </Alert>
  )
}
