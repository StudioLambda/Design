'use client'

import { useState } from 'react'
import { InlineEdit } from '@studiolambda/design'

export function InlineEditPreview() {
  const [name, setName] = useState('Summer campaign')

  async function rename(next: string) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setName(next)
  }

  return <InlineEdit label="Project name" value={name} action={rename} required />
}
