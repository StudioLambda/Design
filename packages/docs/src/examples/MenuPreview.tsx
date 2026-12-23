'use client'

import { useId, useState } from 'react'
import { Button, Menu, MenuItem, Separator } from '@studiolambda/design'

export function MenuPreview() {
  const id = useId()
  const [isArchived, setIsArchived] = useState(false)

  return (
    <div>
      <Button popoverTarget={id} aria-haspopup="menu">
        {isArchived ? 'Archived project' : 'Project'}
      </Button>
      <Menu id={id} label="Project">
        <MenuItem href="/">Go to the overview</MenuItem>
        <MenuItem disabled>Move</MenuItem>
        <Separator />
        <MenuItem action={async () => setIsArchived(!isArchived)}>
          {isArchived ? 'Restore' : 'Archive'}
        </MenuItem>
      </Menu>
    </div>
  )
}
