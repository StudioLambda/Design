import { Plus } from 'lucide-react'
import { Button } from '@studiolambda/design'

export function ButtonWithIcon() {
  return (
    <Button>
      <Plus size={18} />
      New project
    </Button>
  )
}
