'use client'

import { useActionState, useId } from 'react'
import {
  Alert,
  Button,
  DatePicker,
  Dialog,
  Field,
  Form,
  Input,
  NumberField,
  Stack,
  Text,
} from '@studiolambda/design'
import { type Walk } from './walks'

const firstDay = '2027-06-12'
const lastDay = '2027-09-26'

interface Result {
  readonly errors?: Readonly<Record<string, string>>
  readonly message?: string
}

async function send(_result: Result, data: FormData): Promise<Result> {
  // Your own request goes here.
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const leaving = String(data.get('leaving'))

  if (leaving < firstDay || leaving > lastDay) {
    return { errors: { leaving: 'The huts are open from 12 June to 26 September.' } }
  }

  return { message: `We look at the beds and write to ${data.get('email')} within a day.` }
}

interface RequestProps {
  readonly id: string
  readonly walk: Walk
}

export function Request({ id, walk }: RequestProps) {
  const formId = useId()
  const [{ errors, message }, action] = useActionState(send, {})

  return (
    <Dialog
      id={id}
      side="end"
      title={`${walk.name}, ${walk.days} days`}
      actions={
        <Button type="submit" variant="solid" form={formId}>
          Send
        </Button>
      }>
      <Form id={formId} action={action} errors={errors}>
        <Stack gap="large">
          <Text tone="soft">
            Nothing to pay yet. We check that every hut has room, and hold it for three days.
          </Text>
          <Field label="Leaving on" name="leaving" required>
            <DatePicker min={firstDay} max={lastDay} />
          </Field>
          <Field label="People" name="people" hint="Up to 8. Larger groups, write to us.">
            <NumberField min={1} max={8} defaultValue={2} />
          </Field>
          <Field label="Email" name="email" required>
            <Input type="email" autoComplete="email" />
          </Field>
          {message !== undefined && (
            <Alert status="success" title="Sent">
              {message}
            </Alert>
          )}
        </Stack>
      </Form>
    </Dialog>
  )
}
