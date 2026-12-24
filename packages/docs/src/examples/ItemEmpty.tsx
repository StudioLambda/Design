import { Folder } from 'lucide-react'
import { Button, Item } from '@studiolambda/design'

export function ItemEmpty() {
  return (
    <Item
      direction="column"
      media={<Folder size={20} />}
      title="No projects yet"
      description="A project keeps the files and the people of one piece of work together."
      actions={<Button variant="solid">New project</Button>}
    />
  )
}
