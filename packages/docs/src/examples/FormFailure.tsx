'use client'

import { useActionState } from 'react'
import { Field, Form, Stack, SubmitButton, Text, Textarea } from '@studiolambda/design'

interface Errors {
  readonly [name: string]: string
}

async function send(): Promise<Errors> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return { form: 'The message was not sent. Try again.' }
}

export function FormFailure() {
  const [errors, action] = useActionState(send, {})

  return (
    <Form action={action} errors={errors} style={{ width: 320 }}>
      <Stack gap="medium">
        <Field label="Message" name="message" required>
          <Textarea />
        </Field>
        <Text role="status">{errors.form}</Text>
        <SubmitButton>Send</SubmitButton>
      </Stack>
    </Form>
  )
}
