'use client'

import { useActionState } from 'react'
import { Box, Button, Field, Form, Input, Stack } from '@studiolambda/design'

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
    <Box size="small">
      <Form action={action} errors={errors}>
        <Stack gap="medium">
          <Field label="Name" name="name">
            <Input autoComplete="off" defaultValue="Ada Lovelace" />
          </Field>
          <Field label="Username" name="username" hint="ada is taken." required>
            <Input autoComplete="off" defaultValue="ada" />
          </Field>
          <Button type="submit" variant="solid">
            Sign up
          </Button>
        </Stack>
      </Form>
    </Box>
  )
}
