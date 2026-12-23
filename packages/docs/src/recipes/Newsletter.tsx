'use client'

import { useActionState } from 'react'
import { Alert, Button, Field, Form, Grid, Input, Section, Stack } from '@studiolambda/design'

interface Result {
  readonly errors?: Readonly<Record<string, string>>
  readonly message?: string
}

async function subscribe(_result: Result, data: FormData): Promise<Result> {
  // Your own request goes here.
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const email = String(data.get('email'))

  if (email.endsWith('@example.com')) {
    return { errors: { email: 'That is an example address. Use your own.' } }
  }

  return { message: `The next letter goes to ${email}.` }
}

export function Newsletter() {
  const [{ errors, message }, action] = useActionState(subscribe, {})

  return (
    <Grid columns={{ base: 1, wide: 2 }} gap={{ base: 'large', wide: 'huge' }}>
      <Section
        title="Letters from the bench"
        description="Once a month: one repair, step by step, and what we changed in Mendry."
      />
      <Form action={action} errors={errors}>
        <Stack gap="medium">
          <Field label="Email" name="email" required>
            <Input type="email" autoComplete="email" placeholder="you@yourshop.com" />
          </Field>
          <Button type="submit" variant="solid">
            Subscribe
          </Button>
          {message !== undefined && <Alert title="You are on the list">{message}</Alert>}
        </Stack>
      </Form>
    </Grid>
  )
}
