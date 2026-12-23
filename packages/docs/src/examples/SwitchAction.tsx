'use client'

import { useState } from 'react'
import { Switch } from '@studiolambda/design'

export function SwitchAction() {
  const [isPublic, setIsPublic] = useState(false)

  async function save(checked: boolean) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsPublic(checked)
  }

  return (
    <Switch checked={isPublic} action={save}>
      Public profile
    </Switch>
  )
}
