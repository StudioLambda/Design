'use client'

import { useId, useState } from 'react'
import { Button, Menu, MenuItem, Separator } from '@studiolambda/design'

// Stands in for a request.
function remove() {
  return new Promise<void>((resolve) => setTimeout(resolve, 1000))
}

export function MenuPreview() {
  const id = useId()
  const [isArchived, setIsArchived] = useState(false)

  async function toggle() {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsArchived(!isArchived)
  }

  return (
    <div>
      <Button popoverTarget={id} aria-haspopup="menu">
        {isArchived ? 'Archived project' : 'Project'}
      </Button>
      <Menu id={id} label="Project">
        <MenuItem href="/">Go to the overview</MenuItem>
        <MenuItem disabled>Move</MenuItem>
        <Separator />
        <MenuItem action={toggle}>{isArchived ? 'Restore' : 'Archive'}</MenuItem>
        <MenuItem variant="danger" action={remove}>
          Delete
        </MenuItem>
      </Menu>
    </div>
  )
}
