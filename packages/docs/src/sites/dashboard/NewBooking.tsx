'use client'

import { useId, useRef } from 'react'
import {
  Button,
  Dialog,
  Field,
  Form,
  Input,
  NumberField,
  Select,
  Stack,
} from '@studiolambda/design'
import { type Arrival, huts } from './data'

interface NewBookingProps {
  readonly id: string
  readonly addAction: (arrival: Omit<Arrival, 'id'>) => Promise<void>
}

export function NewBooking({ id, addAction }: NewBookingProps) {
  const formId = useId()
  const dialog = useRef<HTMLDialogElement>(null)

  async function add(data: FormData) {
    await addAction({
      name: String(data.get('name')),
      email: String(data.get('email')),
      hut: String(data.get('hut')),
      people: Number(data.get('people')),
      due: String(data.get('due')),
    })
    dialog.current?.close()
  }

  return (
    <Dialog
      ref={dialog}
      id={id}
      side="end"
      title="New booking for tonight"
      actions={
        <Button type="submit" variant="solid" form={formId}>
          Book
        </Button>
      }>
      <Form id={formId} action={add}>
        <Stack gap="large">
          <Field label="Name" name="name" required>
            <Input autoComplete="off" />
          </Field>
          <Field label="Email" name="email" required>
            <Input type="email" autoComplete="off" />
          </Field>
          <Field label="Hut" name="hut">
            <Select>
              {huts
                .filter(({ beds, taken }) => taken < beds)
                .map(({ name, beds, taken }) => (
                  <option key={name} value={name}>
                    {name}, {beds - taken} free
                  </option>
                ))}
            </Select>
          </Field>
          <Field label="People" name="people">
            <NumberField min={1} max={8} defaultValue={2} />
          </Field>
          <Field label="Due at" name="due" required>
            <Input type="time" defaultValue="18:00" />
          </Field>
        </Stack>
      </Form>
    </Dialog>
  )
}
