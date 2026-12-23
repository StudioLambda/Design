'use client'

import { useActionState } from 'react'
import { Field, Form, Input, Stack, SubmitButton } from '@studiolambda/design'

interface Errors {
  readonly [name: string]: string
}

async function signUp(_errors: Errors, data: FormData): Promise<Errors> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (data.get('username') === 'ada') {
    return { username: 'This username is taken. Try another one.' }
  }

  return {}
}

export function FormPreview() {
  const [errors, action] = useActionState(signUp, {})

  return (
    <Form action={action} errors={errors} style={{ width: 320 }}>
      <Stack gap="medium">
        <Field label="Name" name="name">
          <Input autoComplete="off" defaultValue="Ada Lovelace" />
        </Field>
        <Field label="Username" name="username" hint="ada is taken." required>
          <Input autoComplete="off" defaultValue="ada" />
        </Field>
        <SubmitButton variant="solid">Sign up</SubmitButton>
      </Stack>
    </Form>
  )
}
