import { ArrowRight, Plus, Trash2 } from 'lucide-react'
import { Button, Stack } from '@studiolambda/design'

export function ButtonPreview() {
  return (
    <Stack align="center">
      <Stack direction="row" gap="small" justify="center">
        <Button variant="solid">Save changes</Button>
        <Button>Cancel</Button>
      </Stack>
      <Stack direction="row" gap="small" justify="center">
        <Button>
          <Plus size={18} />
          New project
        </Button>
        <Button label="Delete" icon={<Trash2 size={18} />} />
        <Button variant="bare">
          Next
          <ArrowRight size={18} />
        </Button>
      </Stack>
    </Stack>
  )
}
