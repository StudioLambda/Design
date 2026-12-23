'use client'

import { useId } from 'react'
import { Button, Dialog, toast, Toaster } from '@studiolambda/design'

export function ToasterInDialog() {
  const id = useId()

  return (
    <>
      <Button command="show-modal" commandFor={id}>
        Open the dialog
      </Button>
      <Dialog
        id={id}
        title="Share the post"
        actions={
          <Button onClick={() => toast('Link not copied', { status: 'error' })}>Copy link</Button>
        }>
        The toast shows above, and can be pressed.
      </Dialog>
      <Toaster />
    </>
  )
}
