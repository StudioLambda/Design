'use client'

import { useActionState } from 'react'
import { Box, Button, Field, Form, Stack, Text, Textarea } from '@studiolambda/design'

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
    <Box size="small">
      <Form action={action} errors={errors}>
        <Stack gap="medium">
          <Field label="Message" name="message" required>
            <Textarea />
          </Field>
          <Text role="status">{errors.form}</Text>
          <Button type="submit">Send</Button>
        </Stack>
      </Form>
    </Box>
  )
}
