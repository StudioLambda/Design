'use client'

import { Button, toast, Toaster } from '@studiolambda/design'

const files = ['Notes', 'Budget', 'Photos', 'Contacts', 'Drafts']

function fail() {
  files.forEach((file) => toast(`${file} was not uploaded`, { status: 'error' }))
}

export function ToasterMany() {
  return (
    <>
      <Button onClick={fail}>Upload five files offline</Button>
      <Toaster />
    </>
  )
}
