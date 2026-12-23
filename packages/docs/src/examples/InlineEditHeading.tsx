'use client'

import { useState } from 'react'
import { Heading, InlineEdit } from '@studiolambda/design'

export function InlineEditHeading() {
  const [title, setTitle] = useState('Notes from Girona')

  async function save(next: string) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setTitle(next)
  }

  return (
    <Heading level={3} size="heading">
      <InlineEdit label="Title" value={title} action={save} required />
    </Heading>
  )
}
