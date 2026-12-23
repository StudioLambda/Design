'use client'

import { Form, SubmitButton } from '@studiolambda/design'

function save() {
  return new Promise<void>(function (resolve) {
    setTimeout(resolve, 1500)
  })
}

export function SubmitButtonPreview() {
  return (
    <Form action={save}>
      <SubmitButton variant="solid">Save changes</SubmitButton>
    </Form>
  )
}
