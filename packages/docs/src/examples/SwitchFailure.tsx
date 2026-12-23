'use client'

import { useState } from 'react'
import { Switch, Text } from '@studiolambda/design'

function saveProfile() {
  return new Promise<void>(function (_resolve, reject) {
    setTimeout(() => reject(new Error('The server did not answer')), 1000)
  })
}

export function SwitchFailure() {
  const [isPublic, setIsPublic] = useState(false)
  const [message, setMessage] = useState('')

  async function save(checked: boolean) {
    try {
      await saveProfile()
      setIsPublic(checked)
    } catch {
      setMessage('Your profile was not changed. Try again.')
    }
  }

  return (
    <div>
      <Switch checked={isPublic} action={save}>
        Public profile
      </Switch>
      <Text role="status" size="small">
        {message}
      </Text>
    </div>
  )
}
