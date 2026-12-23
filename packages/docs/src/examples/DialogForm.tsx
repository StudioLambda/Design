'use client'

import { useId, useRef, useState } from 'react'
import { Button, Dialog, Input, Text } from '@studiolambda/design'

export function DialogForm() {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('Lambda Query')

  function rename(data: FormData) {
    setName(String(data.get('name')))
    dialog.current?.close()
  }

  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Rename {name}</Button>
      <Dialog
        ref={dialog}
        title="Rename the project"
        actions={
          <Button variant="solid" type="submit" form={id}>
            Rename
          </Button>
        }>
        <form id={id} action={rename}>
          <Text as="div" size="small">
            <label htmlFor={`${id}-name`}>Name</label>
            <Input id={`${id}-name`} name="name" defaultValue={name} required />
          </Text>
        </form>
      </Dialog>
    </>
  )
}
