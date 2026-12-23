'use client'

import { useState } from 'react'
import { Checkbox, Stack } from '@studiolambda/design'

const files = ['Cover', 'Contract', 'Invoice']

export function CheckboxIndeterminate() {
  const [selected, setSelected] = useState(['Cover'])

  function toggle(file: string) {
    setSelected(
      selected.includes(file) ? selected.filter((name) => name !== file) : [...selected, file]
    )
  }

  return (
    <Stack>
      <Checkbox
        checked={selected.length === files.length}
        indeterminate={selected.length > 0 && selected.length < files.length}
        onChange={(event) => setSelected(event.currentTarget.checked ? files : [])}>
        All files
      </Checkbox>
      {files.map((file) => (
        <Checkbox key={file} checked={selected.includes(file)} onChange={() => toggle(file)}>
          {file}
        </Checkbox>
      ))}
    </Stack>
  )
}
