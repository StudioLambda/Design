'use client'

import { Button, Form } from '@studiolambda/design'

function save() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1500)
  })
}

export function ButtonSubmit() {
  return (
    <Form action={save}>
      <Button type="submit" variant="solid">
        Save changes
      </Button>
    </Form>
  )
}
