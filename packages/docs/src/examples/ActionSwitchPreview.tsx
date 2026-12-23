'use client'

import { useState } from 'react'
import { ActionSwitch } from '@studiolambda/design'

export function ActionSwitchPreview() {
  const [isPublic, setIsPublic] = useState(false)

  async function save(checked: boolean) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsPublic(checked)
  }

  return (
    <ActionSwitch checked={isPublic} action={save}>
      Public profile
    </ActionSwitch>
  )
}
