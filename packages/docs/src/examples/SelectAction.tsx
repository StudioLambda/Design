'use client'

import { useState } from 'react'
import { Select } from '@studiolambda/design'

export function SelectAction() {
  const [role, setRole] = useState('editor')

  async function save(next: string) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setRole(next)
  }

  return (
    <Select aria-label="Role of Ada" value={role} action={save} style={{ width: 200 }}>
      <option value="viewer">Viewer</option>
      <option value="editor">Editor</option>
      <option value="owner">Owner</option>
    </Select>
  )
}
