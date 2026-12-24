import { Button, Stack } from '@studiolambda/design'
import { Plus } from 'lucide-react'

export function ButtonSize() {
  return (
    <Stack direction="row" gap="medium">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
      <Button size="small" label="Add photo" icon={<Plus size={16} aria-hidden />} />
    </Stack>
  )
}
