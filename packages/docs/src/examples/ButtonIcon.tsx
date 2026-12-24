import { Plus } from 'lucide-react'
import { Button, Stack } from '@studiolambda/design'

export function ButtonIcon() {
  return (
    <Stack direction="row" gap="small">
      <Button label="Add photo" icon={<Plus size={18} />} />
      <Button variant="soft" label="Add photo" icon={<Plus size={18} />} />
      <Button variant="solid" label="Add photo" icon={<Plus size={18} />} />
    </Stack>
  )
}
