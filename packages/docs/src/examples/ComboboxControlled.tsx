'use client'

import { useState } from 'react'
import { Combobox, Field, Stack, Text } from '@studiolambda/design'

const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
]

export function ComboboxControlled() {
  const [size, setSize] = useState('m')

  return (
    <Stack gap="small">
      <Field label="Size" style={{ width: 320, maxWidth: '100%' }}>
        <Combobox options={sizes} value={size} onChange={setSize} />
      </Field>
      <Text size="small" tone="soft">
        Value: {size || 'none'}
      </Text>
    </Stack>
  )
}
